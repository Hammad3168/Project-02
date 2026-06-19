import mongoose, { Schema } from "mongoose";
import PLM from "passport-local-mongoose";

const userSchema = mongoose.Schema(
  {
    email: {
      type: String,
      unique: [true, "Email already registered"],
    },
    profileImage: {
      url: String,
      public_id: String,
    },
    fullName: {
      type: String,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isVarified: { type: Boolean, default: false },
    otp: { type: String, default: null },
    otpExpries: { type: Date, default: null },
    address: { type: String },
    city: { type: String },
    phoneNo: {
      type: String,
    },

    favorites: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
    cart: {
      type: Schema.Types.ObjectId,
      ref: "Cart",
    },
  },
  { timestamps: true },
);

const passportLocalMongoose = PLM.default || PLM;

userSchema.plugin(passportLocalMongoose);
export const User = mongoose.model("User", userSchema);

// mongoose
//   .connect("mongodb://127.0.0.1:27017/Ecommerce")
//   .then(() => console.log("Connected to DB!"));
