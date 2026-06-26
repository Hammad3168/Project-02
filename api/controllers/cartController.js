import { Cart } from "../models/cart.js";
import { Product } from "../models/product.js";
import { User } from "../models/user.js";

export const getCart = async (req, res) => {
  const userId = req.user._id;
  const cart = await Cart.findOne({ userId }).populate("items.productId");

  if (!cart) {
    return res.json({ success: false, message: "no item in cart" });
  }
  res.status(200).json({
    success: true,
    cart,
  });
};

export const addToCart = async (req, res) => {
  const userId = req.user._id;

  // Check if user is verified
  const user = await User.findById(userId);
  if (!user?.isVarified) {
    return res.status(400).json({
      success: false,
      message: "Please verify your email first before adding to cart",
    });
  }

  console.log(userId);

  const { productId } = req.body;
  console.log(productId);

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(400).json({
      success: false,
      message: "product not found",
    });
  }
  let cart = await Cart.findOne({ userId: userId });
  if (!cart) {
    cart = new Cart({
      userId,
      items: [{ productId, quantity: 1, price: Number(product.price) }],
      totalPrice: Number(product.price),
    });
  } else {
    const itemIndex = cart.items.findIndex((p) =>
      p.productId.equals(productId),
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += 1;
    } else {
      cart.items.push({ productId, quantity: 1, price: Number(product.price) });
    }
    cart.totalPrice = cart.items.reduce(
      (acc, item) => acc + Number(item.price) * item.quantity,
      0,
    );
  }
  await cart.save();
  const populatedCart = await Cart.findOne(cart._id).populate(
    "items.productId",
  );
  res.status(200).json({
    success: true,
    message: "Added to cart",
    cart: populatedCart,
  });
};

export const updateCart = async (req, res) => {
  const userId = req.user._id;
  const { productId, newQuantity } = req.body;
  console.log(productId, newQuantity);
  if (newQuantity < 1) {
    return res.status(400).json({
      success: false,
      message: "connot be set less then 1",
    });
  }
  const cart = await Cart.findOne({ userId });
  const itemIndex = cart.items.findIndex((p) => p.productId.equals(productId));

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity = newQuantity;

    cart.totalPrice = cart.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    await cart.save();
    const populatedCart = await Cart.findById(cart._id).populate(
      "items.productId",
    );
    return res.status(200).json({
      success: true,
      message: "cart updated successfully",
      cart: populatedCart,
    });
  } else {
    return res.status(404).json({
      success: false,
      message: "Product not in cart",
    });
  }
};

export const removeItem = async (req, res) => {
  const { productId } = req.params;
  console.log(productId);

  const updatedCart = await Cart.findOneAndUpdate(
    { userId: req.user._id },
    { $pull: { items: { productId: productId } } },
    { new: true },
  ).populate("items.productId");

  if (!updatedCart) {
    return res.status(404).json({ success: false, message: "Cart not found" });
  }

  updatedCart.totalPrice = updatedCart.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  await updatedCart.save();

  res
    .status(200)
    .json({ success: true, message: "Product removed from cart", updatedCart });
};
