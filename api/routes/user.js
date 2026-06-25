import express from "express";

import {
  addFavorite,
  editProfile,
  forgetPassword,
  getAllUsers,
  getUser,
  login,
  logout,
  resendOtp,
  resetPassword,
  signup,
  verifyOtp,
} from "../controllers/userController.js";
import { upload } from "../cloudinary/multerCloudinary.js";

const router = express.Router();

// Get All Users
router.get("/", getAllUsers);

// get User route
router.get("/me", getUser);

// profile update route
router.put("/profile", upload.single("profileImage"), editProfile);

// add favorite route
router.post("/favorite", addFavorite);

// signup route / send verify code
router.post("/signup", signup);

// verifly-otp route
router.post("/verify-otp", verifyOtp);

// resend-otp route
router.post("/resend-otp", resendOtp);

// login route
router.post("/login", login);

// forget-password route
router.post("/forget-password", forgetPassword);

// reset password route
router.post("/change-password", resetPassword);

// logout route
router.delete("/logout", logout);

export default router;
