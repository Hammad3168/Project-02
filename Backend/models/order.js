import mongoose, { Schema } from "mongoose";

const ordersSchema = mongoose.Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  productId: [
    {
      product: {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
      quantity: { type: Number, required: true },
    },
  ],
  tax: { type: Number, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: "Rs" },
  shipping: { type: Number, required: true },
  orderStatus: {
    type: String,
    enum: ["Placed", "Processing", "Delivered", "Cancelled"],
    default: "Placed",
  },
  paymentMethod: {
    type: String,
    enum: ["COD", "JazzCash/EasyPaisa"],
    default: "COD",
  },
  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed"],
    default: "Pending",
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true,
  },
});

export const Order = mongoose.model("Order", ordersSchema);
