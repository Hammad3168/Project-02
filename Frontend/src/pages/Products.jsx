import { ProductCards } from "../components/HomeProducts.jsx";
import { Navbaar } from "../components/Navbar.jsx";
import { Footers } from "../components/Footer.jsx";
import axios from "axios";
import { useContext } from "react";
import { UserContext } from "../UserContext.jsx";
import { useState } from "react";
import { toast } from "react-toastify";
import { useEffect } from "react";

function Products() {
  const [selectBrand, setSelectBrand] = useState([]);
  const [filterProduct, setFilterProduct] = useState([]);

  const fetchFilterProducts = async () => {
    try {
      const res = await axios.get(
        `/api/v1/products/filter?brand=${selectBrand}`,
      );
      if (res.data.success) {
        setFilterProduct(res.data.filterdProducts);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };
  useEffect(() => {
    fetchFilterProducts();
  }, [selectBrand]);
  const handleClick = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectBrand((prev) => [...prev, value]);
      console.log(`selected value: ${value}`);
    } else {
      setSelectBrand((prev) => prev.filter((brand) => brand !== value));
      console.log(`remove value: ${value}`);
    }
  };

  const { products } = useContext(UserContext);
  return (
    <div>
      <Navbaar />
      <div className="md:ms-8 md:me-8">
        {/* Product Header */}
        <div className="mt-3 mb-8 h-50 ">
          <img
            className="w-full h-full object-fit rounded-lg"
            src="https://i.pinimg.com/1200x/ef/34/8e/ef348e9dae8873fb90360f3fadfb15b8.jpg"
            alt=""
          />
        </div>
        {/* Filter Section */}

        <div className="flex justify-between items-between">
          <div className="hidden md:block">
            <aside className="w-full md:w-40 lg:w-64 flex-shrink-0 bg-white p-4">
              {/* Brand Section */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-xs uppercase tracking-widest text-gray-900">
                    Brand
                  </h3>
                  <button className="text-[10px] text-gray-400 underline uppercase">
                    Reset
                  </button>
                </div>

                <div className="space-y-3">
                  {products?.map((item) => (
                    <label
                      key={item._id}
                      className="flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          value={item.brand}
                          onChange={handleClick}
                          className="w-4 h-4 accent-black border-gray-300 rounded"
                        />
                        <span
                          className={
                            selectBrand.includes(item.brand)
                              ? "font-bold text-black"
                              : "text-gray-500"
                          }
                        >
                          {item.brand}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {products.length}
                      </span>
                    </label>
                  ))}
                </div>
                <button className="mt-5 w-full py-2 bg-black text-white text-[10px] rounded-full font-bold uppercase tracking-tighter">
                  Show more
                </button>
              </div>

              <hr className="border-gray-100 mb-8" />

              {/* Category Section */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-xs uppercase tracking-widest text-gray-900">
                    Category
                  </h3>
                  <button className="text-[10px] text-gray-400 underline uppercase">
                    Reset
                  </button>
                </div>

                <div className="space-y-3">
                  {[
                    "Sneakers",
                    "T-Shirts",
                    "Jacket",
                    "Broken",
                    "Sweaters",
                    "Overhemden",
                  ].map((cat, index) => (
                    <div
                      key={cat}
                      className="flex justify-between items-center cursor-pointer"
                    >
                      <span
                        className={`text-sm ${index === 0 ? "font-bold text-black" : "text-gray-500"}`}
                      >
                        {cat}
                      </span>
                      <span className="text-xs text-gray-400">
                        {Math.floor(Math.random() * 150)}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-[10px] font-bold text-gray-400 uppercase underline">
                  Show more
                </button>
              </div>

              <hr className="border-gray-100 mb-8" />

              {/* Price Range Section */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-xs uppercase tracking-widest text-gray-900">
                    Price
                  </h3>
                  <button className="text-[10px] text-gray-400 underline uppercase">
                    Reset
                  </button>
                </div>

                <div className="px-1">
                  {/* Custom Slider Track */}
                  <div className="h-[2px] bg-gray-200 relative mb-4">
                    <div className="absolute h-full w-1/2 bg-black left-[10%]"></div>
                    {/* Knobs */}
                    <div className="absolute w-3 h-3 bg-black rounded-full -top-1 left-[10%] border-2 border-white shadow-sm"></div>
                    <div className="absolute w-3 h-3 bg-black rounded-full -top-1 left-[60%] border-2 border-white shadow-sm"></div>
                  </div>
                  <div className="flex justify-between text-[9px] font-bold text-gray-900 uppercase">
                    <span>10k</span>
                    <span>100k</span>
                    <span>1500k</span>
                    <span>5000k</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
          {/* Product Card Section */}
          <main className="flex-1">
            <h1 className="text-2xl text-center font-bold">Wink Collection</h1>
            <ProductCards
              filterProduct={filterProduct}
              gridCols={"grid-cols-2 p-3 sm:grid-cols-3 md:grid-cols-4"}
            />
          </main>
        </div>
      </div>
      <Footers />
    </div>
  );
}

export default Products;
