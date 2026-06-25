import express from "express";

import {
  distroyProduct,
  updateProduct,
  getAllProducts,
  getProduct,
  newproduct,
  showProduct,
  filterdProducts,
} from "../controllers/productController.js";
import { upload } from "../cloudinary/multerCloudinary.js";

const router = express.Router();

router.get("/filter", filterdProducts);

router.get("/:productId", getProduct);

// new Product route
router.post("/new", upload.array("images", 5), newproduct);

// get product
router.get("/", getAllProducts);

// details product
router.get("/info/:productId", showProduct);

// edit Product route
router.put("/:productId", updateProduct);

// destroy product rotue
router.delete("/:productId", distroyProduct);

export default router;
