import axios from "axios";

import { AiOutlinePlus } from "react-icons/ai";
import { Navbaar } from "../components/Navbar";
import { useState, useContext } from "react";
import { UserContext } from "../UserContext";
import { FloatingLabel } from "flowbite-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Address() {
  const { cart } = useContext(UserContext);
  const [showMethods, setShowMethods] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [transactionId, setTransactionId] = useState("");
  const navigate = useNavigate();

  const subtotal = cart?.totalPrice;
  const discountAmount = subtotal / 10;
  const totalWithDiscount = subtotal - discountAmount;
  const shipping = totalWithDiscount > 50 ? 0 : 10;
  const tax = parseFloat((totalWithDiscount * 0.3).toFixed(2));
  const total = totalWithDiscount + shipping + tax;

  const items = cart?.items.map((item) => ({
    product: item.productId._id,
    quantity: item.quantity,
  }));

  const data = {
    productId: items,
    tax: tax,
    amount: total,
    shipping: shipping,
  };

  if (paymentMethod === "Manual") {
    ((data.paymentMethod = "JazzCash/EasyPaisa"),
      (data.transactionId = transactionId));
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post("/api/v1/admin/create", data);
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    }
  };
  const handleItemsRemove = async () => {
    try {
      const res = await axios.put("/api/v1/admin/remove-item");
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    }
  };
  return (
    <div>
      <Navbaar />
      {!showMethods ? (
        <div className="bg-gray-50 flex flex-col items-center justify-center min-h-[80vh] p-4 md:p-10 font-sans text-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-400 h-fit">
              <h2 className="text-1xl font-bold mb-3">Order Summary</h2>

              <div className="flex gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Discount voucher"
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
                <button className="border border-black rounded-full px-6 py-2 text-sm font-medium hover:bg-black hover:text-white transition-all">
                  Apply
                </button>
              </div>

              <div className="space-y-3 text-sm border-b pb-4">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-500">Sub Total</span>
                  <span className="font-bold">{subtotal}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-gray-500">Discount (10%)</span>
                  <span className="font-bold">{discountAmount}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-bold">{shipping}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-gray-500">Delivery fee</span>
                  <span className="font-bold">{tax}</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-black">Rs.{total}</span>
              </div>
              <div className="flex items-center gap-2 mb-8 p-3 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                <div className="mt-1 border border-gray-400 rounded-full p-0.5">
                  <AiOutlinePlus className="rotate-45" size={10} />
                </div>
                <p className="text-[10px] leading-tight text-gray-500">
                  <span className="font-bold text-gray-700">
                    90 Day Limited Warranty
                  </span>{" "}
                  against manufacturer's defects.{" "}
                  <span className="underline cursor-pointer">Details</span>
                </p>
              </div>
            </div>
            <div className="lg:col-span-2 border p-5 border-gray-400 rounded-3xl bg-white shadow-sm">
              <div className="grid grid-cols-1 gap-5">
                <FloatingLabel variant="outlined" label="Full Name" />
                <FloatingLabel variant="outlined" label="Phone Number" />
                <div className="grid grid-cols-2 gap-5">
                  <FloatingLabel variant="outlined" label="City" />
                  <FloatingLabel variant="outlined" label="Country" />
                </div>
                <FloatingLabel variant="outlined" label="Address" />
              </div>
              <button
                onClick={() => setShowMethods(true)}
                className="mt-5 w-full bg-cyan-900 text-white rounded-full py-2 font-bold hover:opacity-90 transition-opacity"
              >
                Processed to check
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Payment Method
          </h2>

          <div className="space-y-4">
            {/* Option 1: Cash on Delivery */}
            <label
              className={`flex items-center p-4 border rounded-lg cursor-pointer transition ${paymentMethod === "COD" ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}
            >
              <input
                type="radio"
                name="payment"
                className="hidden"
                onChange={() => setPaymentMethod("COD")}
              />
              <span className="flex-1 font-medium text-gray-700">
                Cash on Delivery (COD)
              </span>
              {paymentMethod === "COD" && (
                <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow"></div>
              )}
            </label>

            {/* Option 2: EasyPaisa / JazzCash */}
            <label
              className={`flex items-center p-4 border rounded-lg cursor-pointer transition ${paymentMethod === "Manual" ? "border-green-500 bg-green-50" : "border-gray-200"}`}
            >
              <input
                type="radio"
                name="payment"
                className="hidden"
                onChange={() => setPaymentMethod("Manual")}
              />
              <div className="flex-1">
                <span className="font-medium text-gray-700">
                  EasyPaisa / JazzCash
                </span>
                <p className="text-xs text-gray-500">
                  Pay manually and provide TID
                </p>
              </div>
              {paymentMethod === "Manual" && (
                <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow"></div>
              )}
            </label>
          </div>

          {/* Manual Payment Instructions Box */}
          {paymentMethod === "Manual" && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-green-500 animate-fade-in">
              <p className="text-sm text-gray-700 mb-2 font-semibold underline">
                Instructions:
              </p>
              <ul className="text-xs text-gray-600 space-y-1 mb-4">
                <li>
                  1. Send amount to:{" "}
                  <span className="font-bold text-gray-900">0309 8877665</span>
                </li>
                <li>
                  2. Account Title:{" "}
                  <span className="font-bold text-gray-900">Hammad Younas</span>
                </li>
                <li>
                  3. Copy the{" "}
                  <span className="text-green-600 font-bold">
                    Transaction ID (TID)
                  </span>{" "}
                  from SMS.
                </li>
              </ul>

              <label className="block text-sm font-medium text-gray-700 mb-1">
                Enter Transaction ID:
              </label>
              <input
                type="text"
                placeholder="e.g. 0123456789"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 outline-none uppercase"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                required
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-8 bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-black transition shadow-md"
            onClick={() => {
              handleSubmit();
              handleItemsRemove();
            }}
          >
            Place Order
          </button>
          <button
            type="button"
            className="w-full mt-8 bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-black transition shadow-md"
            onClick={() => setShowMethods(false)}
          >
            Go Back
          </button>
        </div>
      )}
    </div>
  );
}

export default Address;
