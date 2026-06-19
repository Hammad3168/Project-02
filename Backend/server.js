import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import LocalStaregy from "passport-local";
import passport from "passport";
import session from "express-session";
import { User } from "./models/user.js";
import { attachAbilities } from "./middleware/abilites.js";
import userRouter from "./routes/user.js";
import productRouter from "./routes/product.js";
import orderRouter from "./routes/order.js";
import cartRouter from "./routes/cart.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/Ecommerce")
  .then(() => console.log("Connected to DB!"));

const sessionOptions = {
  secret: "Hammad",
  resave: false,
  saveUninitialized: true,
  maxAge: Date.now() + 7 * 24 * 60 * 60 * 1000,
};

app.use(session(sessionOptions));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStaregy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use(attachAbilities);

app.use("/api/v1/users", userRouter);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/cart", cartRouter);
app.use("/api/v1/admin", orderRouter);

app.use("/", (req, res) => {
  res.status(400).json({
    success: false,
    message: "Page Not Found",
  });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server is connected to PORT ${PORT}`);
});
