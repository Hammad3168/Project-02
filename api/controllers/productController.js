import { v2 as cloudinary } from "cloudinary";
import { warpAsync } from "../utils/warpasync.js";
import { Product } from "../models/product.js";

export const getProduct = warpAsync(async (req, res) => {
  const { productId } = req.params;
  console.log(productId);

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(400).json({
      success: false,
      message: "Product Not Found",
    });
  }
  res.status(200).json({
    success: true,
    product,
  });
});

export const getAllProducts = warpAsync(async (req, res) => {
  const allProducts = await Product.find({});

  res.status(200).json({
    success: true,
    allProducts,
  });
});

export const showProduct = warpAsync(async (req, res) => {
  const { productId } = req.params;
  if (!productId) {
    res.status(400).json({
      success: false,
      message: "Product not found",
    });
  }
  const product = await Product.findById(productId);
  res.status(200).json({
    success: true,
    product,
  });
});

export const newproduct = warpAsync(async (req, res) => {
  if (req.ability.can("create", "Product")) {
    const images = req.files.map((file) => ({
      url: file.path,
      public_id: file.filename,
    }));
    const productData = {
      ...req.body,
      images: images,
      owner: req.user._id,
    };
    const newProduct = new Product(productData);
    await newProduct.save();
    res.status(200).json({
      success: true,
      message: "Product created successfully",
    });
  } else {
    res.status(400).json({
      success: false,
      message: "You din't have permission to create product",
    });
  }
});

export const updateProduct = warpAsync(async (req, res) => {
  const { productId } = req.params;
  const { images, deletePublicIds } = req.body;
  const product = await Product.findById(productId);

  if (req.ability.can("update", product)) {
    if (deletePublicIds && deletePublicIds.length > 0) {
      await Promise.all(
        deletePublicIds.map((publicId) =>
          cloudinary.uploader.destroy(publicId),
        ),
      );
    }
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { $set: { images: images, ...req.body } },
      { new: true },
    );
    console.log(updatedProduct);

    res.status(200).json({
      success: true,
      message: "Updated successfully",
      updatedProduct,
    });
  } else {
    return res.status(400).json({
      success: false,
      message: "you dont have permission to update",
    });
  }
});

export const distroyProduct = async (req, res) => {
  const { productId } = req.params;
  console.log(productId);
  const product = await Product.findById(productId);

  if (!product) {
    return res.status(400).json({
      success: false,
      message: "Product Not Found",
    });
  }
  if (req.ability.can("delete", product)) {
    for (let i = 0; i < product.images.length; i++) {
      await cloudinary.uploader.destroy(product.images[i].public_id);
    }
    await Product.findByIdAndDelete(productId);
    res.status(200).json({
      success: true,
      message: "Deleted Successfully",
    });
  } else {
    res.status(400).json({
      success: false,
      message: "You don't have permission to delete",
    });
  }
};

export const filterdProducts = warpAsync(async (req, res) => {
  const { brand, minPrice, maxPrice } = req.query;

  const brandQuery = brand
    ? Array.isArray(brand)
      ? brand.map((item) => item.trim()).filter(Boolean)
      : brand
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
    : [];

  const priceQuery = {};
  const minValue = Number(minPrice);
  const maxValue = Number(maxPrice);

  if (!Number.isNaN(minValue)) {
    priceQuery.$gte = minValue;
  }
  if (!Number.isNaN(maxValue)) {
    priceQuery.$lte = maxValue;
  }

  const query = {
    ...(brandQuery.length ? { brand: { $in: brandQuery } } : {}),
    ...(Object.keys(priceQuery).length ? { price: priceQuery } : {}),
  };

  const products = await Product.find(query);

  res.status(200).json({
    success: true,
    filterdProducts: products,
  });
});
