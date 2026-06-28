import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { UserContext } from "../UserContext.jsx";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Navbaar } from "../components/Navbar.jsx";
import { Footers } from "../components/Footer.jsx";
import {
  Accordion,
  AccordionContent,
  AccordionPanel,
  AccordionTitle,
  Spinner,
} from "flowbite-react";

import { FaHeart, FaRegHeart } from "react-icons/fa";

function productDetails() {
  const { productId } = useParams();
  const [mainImage, setMainImage] = useState("");
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("S");
  const [loading, setIsLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const { user, fetchUser, toggleFavorite, addToCart } =
    useContext(UserContext);

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      setMainImage(product?.images[0].url);
      try {
        const res = await axios.get(`/api/v1/products/info/${productId}`);
        if (res.data.success) {
          setProduct(res.data.product);
        }
      } catch (error) {
        const errorMsg = error.response?.data?.message || "Somthing went worng";
        toast.error(errorMsg);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, []);

  useEffect(() => {
    const favProducts = async () => {
      if (user && user?.favorites) {
        const isLiked = user?.favorites?.some((fav) => {
          const favId = fav?._id ? fav._id.toString() : fav?.toString();
          return favId === product?._id?.toString();
        });
        setIsFavorite(isLiked);
      }
    };
    favProducts();
  }, [user, product?._id]);
  const handleClick = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    if (!user) {
      toast.error("Please login to add to favorites");
      return;
    }
    await toggleFavorite(product._id);
    await fetchUser();
    setIsFavorite(!isFavorite);
    setIsLoading(false);
  };
  const handleCartClick = async () => {
    if (!user) {
      toast.error("Please login to add in Cart");
      return;
    }
    if (product._id) {
      await addToCart(product._id);
    }
  };
  if (!product) {
    return (
      <div className="flex flex-col gap-3 justify-center items-center h-screen">
        <span>
          <Spinner aria-label="hello" size="xl" />
        </span>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <Navbaar />
      <div className="max-w-7xl mx-auto  p-6 font-poppins text-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Side: Images Section */}
          <div className="space-y-4 flex gap-5">
            <div className="relative rounded-3xl overflow-hidden max-h-[350px] bg-gray-100 aspect-[5/4]">
              <img
                src={
                  mainImage ||
                  (product?.images?.length > 0 ? product.images[0].url : "")
                }
                alt="Main Product"
                className="w-full h-full object-contain "
              />
            </div>

            {/* Thumbnails */}
            <div className="">
              {product?.images.map((imageObj, i) => (
                <div
                  key={i}
                  onClick={() => setMainImage(imageObj.url)}
                  className="bg-white m-1 max-h-[90px]   max-w-[90px] rounded-2xl overflow-hidden border-2 border-transparent hover:border-gray-300 cursor-pointer aspect-square bg-gray-100"
                >
                  <img
                    src={imageObj.url}
                    alt="thumb"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Info Section */}
          <div className="space-y-6 mt-8 md:mt-0 ">
            <div>
              <span className="bg-gray-100 text-xs px-3 py-1 rounded-full text-gray-600">
                {product.category}
              </span>
              <h1 className=" text-lg md:text-3xl font-bold mt-2 ">
                {product.name}
              </h1>
              <p className="text-2xl font-semibold mt-2">Rs {product.price}</p>
            </div>

            {/* Delivery Info */}
            <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50  rounded-xl border border-gray-100">
              <span className="text-gray-400">🕒</span>
              <p>
                Order in <span className="font-bold text-black">02:30:25</span>{" "}
                to get next day delivery
              </p>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Select Size</p>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-8 h-8 text-sm rounded-full border flex items-center justify-center transition-all ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "bg-gray-50 text-gray-600 border-gray-200 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleCartClick}
                disabled={loading}
                className="flex-1 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={handleClick}
                className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50"
              >
                {isFavorite ? (
                  <FaHeart size={20} className="text-black cursor-pointer" />
                ) : (
                  <FaRegHeart size={20} className="cursor-pointer" />
                )}
              </button>
            </div>
            <Accordion>
              <AccordionPanel>
                <AccordionTitle>Description & Fit</AccordionTitle>
                <AccordionContent>
                  <p className="mb-2 text-gray-500 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </AccordionContent>
              </AccordionPanel>
            </Accordion>
          </div>
        </div>
      </div>
      <Footers />
    </div>
  );
}

export default productDetails;
