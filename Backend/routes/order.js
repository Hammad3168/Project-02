import express from "express";
import {
  clearCart,
  createOrder,
  getAllOrders,
  updateOrder,
} from "../controllers/orderController.js";
const router = express.Router();

router.get("/orders", getAllOrders);
router.post("/create", createOrder);
router.put("/remove-item", clearCart);
router.put("/order/:id", updateOrder);

export default router;
