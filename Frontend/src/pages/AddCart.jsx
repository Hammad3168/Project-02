import { HiOutlineTrash } from "react-icons/hi";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { Navbaar } from "../components/Navbar";
import { useEffect, useContext } from "react";

import { UserContext } from "../UserContext";
import { Link } from "react-router-dom";

function AddCart() {
  const { handleupdateQty, fetchCart, cart, removeItem } =
    useContext(UserContext);

  useEffect(() => {
    fetchCart();
  }, []);

  if (!cart) {
    return <div>Loading...</div>;
  }
  const subtotal = cart?.totalPrice;
  const discountAmount = subtotal / 10;
  const finalTotal = subtotal - discountAmount;
  const shipping = finalTotal < 50 ? 0 : 10;
  const tax = parseFloat((finalTotal * 0.3).toFixed(2));
  const total = finalTotal + shipping + tax;
  return (
    <div>
      <Navbaar />
      <div className="bg-gray-50 p-4 md:p-10 font-sans text-gray-800">
        <div className=" mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Product List */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-400">
            <div className="grid grid-cols-1 md:grid-cols-4 pb-4 border-b text-sm font-semibold text-gray-500 gap-4 md:gap-0">
              <span>Product Code</span>
              <span className="text-center md:text-left">Quantity</span>
              <span className="text-center md:text-left">Total</span>
              <span className="text-right">Action</span>
            </div>
            {cart?.items.length ? (
              <div>
                {cart?.items?.map((item) => (
                  <div
                    key={item._id}
                    className="grid grid-cols-1 md:grid-cols-4 items-center py-6 border-b last:border-0 gap-4 md:gap-0"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.productId.images[0].url}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-contain bg-gray-100"
                      />
                      <div>
                        <h3 className="font-bold text-sm md:text-base line-clamp-2">
                          {item.productId.name}
                        </h3>
                        <p className="text-xs text-gray-400">
                          {item.productId.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-center md:justify-start">
                      <div className="flex items-center border border-gray-300 rounded-full px-2 py-1 gap-3 min-w-[110px]">
                        <button
                          onClick={() => {
                            handleupdateQty(item.productId._id, "dec");
                          }}
                          className="text-gray-500 hover:text-black"
                        >
                          <AiOutlineMinus size={14} />
                        </button>
                        <span className="font-semibold text-sm w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => {
                            handleupdateQty(item.productId._id, "inc");
                          }}
                          className="text-gray-500 hover:text-black"
                        >
                          <AiOutlinePlus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="text-center font-bold text-lg">
                      ${item.productId.price * item.quantity}
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => removeItem(item.productId._id)}
                        className="p-2 hover:bg-red-50 rounded-full text-gray-600 hover:text-red-500 transition-colors"
                      >
                        <HiOutlineTrash size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex mt-20 flex-col justify-center items-center">
                <div className="text-xl mb-3 font-bold">Your Cart is empty</div>
                <Link
                  className="flex-1 bg-cyan-700 py-4 px-6 text-lg text-white rounded-full font-semibold hover:bg-cyan-600 transition-colors"
                  to={"/"}
                >
                  Go to shopping
                </Link>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-400 h-fit">
            <h2 className="text-xl font-bold mb-e">Order Summary</h2>

            <div className="flex gap-4 mb-6">
              <input
                type="text"
                placeholder="Discount voucher"
                className="flex-1 w-auto bg-gray-50 border border-gray-200 rounded-full py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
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

            <div className="flex justify-between items-center py-4">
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
            <Link to={"/products/address"}>
              <button className="w-full bg-black text-white rounded-full py-4 font-bold hover:opacity-90 transition-opacity">
                Order Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCart;
