import { Cart } from "../models/cart.js";
import { Order } from "../models/order.js";
import { User } from "../models/user.js";
import { warpAsync } from "../utils/warpasync.js";

export const getAllOrders = warpAsync(async (req, res) => {
  const orders = await Order.find({});
  res.status(200).json({
    success: true,
    orders,
  });
});

export const updateOrder = warpAsync(async (req, res) => {
  const { id } = req.params;
  const order = Order.findById(id);
  if (order) {
    if (req.ability.can("update", Order)) {
      await Order.findByIdAndUpdate(id, req.body);
      res.status(200).json({
        success: true,
        message: "Status has been changed",
      });
    } else {
      res.status(401).json({
        success: false,
        message: "You dont have premission to change status",
      });
    }
  } else {
    res.status(401).json({
      success: false,
      message: "Order not found",
    });
  }
});

export const createOrder = warpAsync(async (req, res) => {
  console.log(req.body);

  const newOrder = new Order({
    ...req.body,
    userId: req.user._id,
  });
  await newOrder.save();
  res.status(200).json({
    success: true,
  });
});

export const clearCart = warpAsync(async (req, res) => {
  const user = await User.findById(req.user.id);
  const cartId = user.cart;
  await Cart.findByIdAndUpdate(cartId, { $set: { items: [] } }, { new: true });
  res.status(200).json({
    success: true,
    message: "Order placed!",
  });
});
