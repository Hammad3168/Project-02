import React, { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useContext } from "react";
import { UserContext } from "../UserContext.jsx";
import { AiOutlineShopping } from "react-icons/ai";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { RiShoppingBagFill } from "react-icons/ri"; // shpping cart click pr black color wala
const SingleProductCard = ({ item }) => {
  const { user, toggleFavorite, fetchUser, addToCart } =
    useContext(UserContext);
  const [IsFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favProducts = async () => {
      if (user && user?.favorites) {
        const isLiked = user?.favorites?.some((fav) => {
          const favId = fav?._id ? fav._id.toString() : fav?.toString();
          return favId === item?._id?.toString();
        });
        setIsFavorite(isLiked);
      }
    };
    favProducts();
  }, [user, item._id]);
  const handleClick = async (e) => {
    if (!user) {
      toast.error("Please login to add to favorites");
      return;
    }
    if (item?._id) {
      await toggleFavorite(item._id);
    }
    await fetchUser();
    setIsFavorite(!IsFavorite);
  };
  const handleCartClick = async () => {
    if (!user) {
      toast.error("Please login to add in Cart");
      return;
    }
    if (item?._id) {
      await addToCart(item._id);
    }
  };

  return (
    <div className="shadow-lg border border-gray-300 w-full h-full p-3 rounded-lg flex flex-col justify-between">
      <Link to={`/products/${item._id}/view`}>
        <img
          className="w-full p-5 rounded-lg aspect-square object-contain"
          src={item.images[0].url}
          alt={item.name}
        />
        <h2 className="text-inter sm:text-[18px] line-clamp-1 text-[15px] font-bold">
          {item.name}
        </h2>
        <p className="text-inter text-[12px] line-clamp-2">
          {item.description}
        </p>
      </Link>

      <div className="gap-2 mt-3 items-center flex justify-between">
        <button className="border border-gray-300 pt-1 pb-1 bg-[#f5f6f7] w-30 rounded-lg">
          Rs {item.price}
        </button>

        <div className=" flex justify-center gap-2 items-center">
          <button type="button" onClick={handleClick}>
            {IsFavorite ? (
              <FaHeart size={20} className="text-black cursor-pointer" />
            ) : (
              <FaRegHeart size={20} className="cursor-pointer" />
            )}
          </button>
          <button
            onClick={handleCartClick}
            className="cursor-pointer"
            type="button"
          >
            <AiOutlineShopping size={30} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProductCard;
