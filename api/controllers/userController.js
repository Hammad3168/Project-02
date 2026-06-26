import { User } from "../models/user.js";
import { warpAsync } from "../utils/warpasync.js";
import passport from "passport";
import sendVarificationEmail from "../utils/sendEmail.js";
import { v2 as cloudinary } from "cloudinary";

export const getAllUsers = warpAsync(async (req, res) => {
  const allUsers = await User.find({});
  res.status(200).json({
    success: true,
    allUsers,
  });
});

export const getUser = warpAsync(async (req, res) => {
  const userId = req.user._id;
  const user = await User.findById(userId)
    .populate("favorites")
    .populate("cart");

  if (!user) {
    res.status(400).json({
      success: false,
      message: "User Not Found",
    });
  } else {
    res.status(200).json({
      success: true,
      user,
    });
  }
});

export const editProfile = warpAsync(async (req, res) => {
  const userId = req.user._id;
  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User Not Found",
    });
  }
  const updateData = req.body;

  if (req.file) {
    if (user.profileImage.public_id) {
      await cloudinary.uploader.destroy(user.profileImage.public_id);
    }
    updateData.profileImage = {
      url: req.file.path,
      public_id: req.file.filename,
    };
  }

  const UpdatedUser = await User.findByIdAndUpdate(
    userId,
    {
      $set: { ...req.body },
    },
    {
      new: true,
      runValidators: true,
    },
  );
  console.log(UpdatedUser);
  res.status(200).json({
    success: true,
    message: "Profile Updated",
    user: UpdatedUser,
  });
});

export const addFavorite = warpAsync(async (req, res) => {
  const { productId } = req.body;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found",
    });
  }
  if (!user.isVarified) {
    return res.status(400).json({
      success: false,
      message: "Please verify your email first",
    });
  }
  const isExist = user.favorites.includes(productId);
  if (isExist) {
    await User.findByIdAndUpdate(userId, { $pull: { favorites: productId } });
    return res.status(200).json({
      success: true,
      message: "Removed form favorites",
    });
  } else {
    await User.findByIdAndUpdate(userId, {
      $addToSet: { favorites: productId },
    });
    return res.status(200).json({
      success: true,
      message: "Added to favorites",
      isFavorite: true,
    });
  }
});

export const signup = warpAsync(async (req, res) => {
  const { username, email, password } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const newUser = new User({ username, email, otp });
  let registerdUser = await User.register(newUser, password);
  await sendVarificationEmail(email, otp);
  res.status(201).json({
    success: true,
    message: "OTP sended! pleace check your email",
    userId: registerdUser._id,
  });
});

export const verifyOtp = warpAsync(async (req, res) => {
  const { userId, otp } = req.body;
  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User Not Found",
    });
  }
  if (user.otp === otp) {
    user.isVarified = true;
    user.otp = undefined;
    await user.save();
    res.status(200).json({
      success: true,
      message: "Email verified successfully, You can now login",
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Invalid OTP",
    });
  }
});

export const resendOtp = warpAsync(async (req, res) => {
  const { userId } = req.body;
  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User Not Found!",
    });
  }
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  await user.save();
  await sendVarificationEmail(user.email, otp);
  res.status(200).json({
    success: true,
    message: "New OTP sended pleace check your email",
  });
});

export const login = (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    if (user.isVarified !== true) {
      return res.status(400).json({
        success: false,
        message: "Please verify your email first",
        userId: user._id,
      });
    }
    req.login(user, (err) => {
      if (err) {
        return next(err);
      } else {
        res.status(200).json({
          success: true,
          message: "Welcome to UrbanWear",
        });
      }
    });
  })(req, res, next);
};

export const checkVerificationStatus = warpAsync(async (req, res) => {
  const { userId } = req.body;
  const user = await User.findById(userId);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User Not Found",
    });
  }
  res.status(200).json({
    success: true,
    isVerified: user.isVarified,
    email: user.email,
  });
});

export const verifyEmailByEmail = warpAsync(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "No account found with this email",
    });
  }

  if (user.isVarified) {
    return res.status(400).json({
      success: false,
      message: "This email is already verified. Please login instead.",
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  await user.save();
  await sendVarificationEmail(email, otp);

  res.status(200).json({
    success: true,
    message: "OTP sent to your email. Please check your inbox.",
    userId: user._id,
  });
});

export const forgetPassword = warpAsync(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    res.status(400).json({
      success: false,
      message: "Invalid credentials",
    });
  }
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  user.otpExpries = Date.now() + 3600000; // 1hour
  await user.save();
  await sendVarificationEmail(user.email, otp);
  res.status(200).json({
    success: true,
    message: "Reset code sended",
  });
});

export const resetPassword = warpAsync(async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const user = await User.findOne({ email, otp });
  if (!user) {
    res.status(400).json({
      success: false,
      message: "Invalid credentials",
    });
  }
  await user.setPassword(newPassword);
  user.otp = undefined;
  await user.save();
  res.status(200).json({
    success: true,
    message: "Password changed successfully",
  });
});

export const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.status(200).json({
      success: true,
      message: "Logout successfully",
    });
  });
};
