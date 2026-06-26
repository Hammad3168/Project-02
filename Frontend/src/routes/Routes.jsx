import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import { Signup } from "../pages/Signup.jsx";
import { VerifyEmail } from "../pages/VerifyEmail.jsx";
import Login from "../pages/Login.jsx";
import AdminDashboard from "../pages/Dashboard.jsx";
import ForgotPassword from "../pages/ForgotPassword.jsx";
import Products from "../pages/Products.jsx";
import Profile from "../pages/Profile.jsx";
import ProductDetails from "../pages/productDetails.jsx";
import NewProduct from "../components/NewProduct.jsx";
import AddCart from "../pages/AddCart.jsx";
import Favorite from "../pages/Favorite.jsx";
import EditProduct from "../pages/EditProduct.jsx";
import Address from "../pages/Address.jsx";
import ContactUs from "../pages/ContactUs.jsx";
import ViewOrder from "../pages/ViewOrder.jsx";
import PricingPage from "../pages/PricingPage.jsx";

function Routers() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/add-cart" element={<AddCart />} />
      <Route path="/favorites" element={<Favorite />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<AdminDashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:productId/view" element={<ProductDetails />} />
      <Route path="/products/:productId/edit" element={<EditProduct />} />
      <Route path="/products/address" element={<Address />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/product/new" element={<NewProduct />} />
      <Route path="/order/view" element={<ViewOrder />} />
      <Route path="/pricing" element={<PricingPage />} />
    </Routes>
  );
}

export default Routers;
