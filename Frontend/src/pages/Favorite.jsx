import React, { useEffect, useState } from "react";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { useContext } from "react";
import { UserContext } from "../UserContext.jsx";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaHeart } from "react-icons/fa";
import { Navbaar } from "../components/Navbar";
import SingleProductCard from "../components/SingleProductCard.jsx";

function Favorite() {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div>loading...</div>;
  }

  return (
    <div>
      <Navbaar />
      <div
        className=" py-10 px-4"
        style={{
          backgroundColor: "#f5f6f7",
          fontFamily: "var(--font-poppins)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <FaHeart className="text-black-600" /> My Wishlist
              </h1>
              <p className="text-gray-500 mt-1">
                You have {user?.favorites.length || 0} items in your favorites
              </p>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:underline">
              Clear All
            </button>
          </div>
        </div>
      </div>
      <div>
        {!user || !user?.favorites.length ? (
          <div className="flex mt-8 flex-col justify-center items-center">
            <div className="text-xl mb-3 font-bold">Your wishlist is empty</div>
            <Link
              className="flex-1 bg-cyan-700 py-4 px-6 text-lg text-white rounded-full font-semibold hover:bg-cyan-600 transition-colors"
              to={"/"}
            >
              Go to shopping
            </Link>
          </div>
        ) : (
          <div className="p-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {user.favorites.map((item) => (
              <SingleProductCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorite;
