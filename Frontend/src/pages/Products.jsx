import { ProductCards } from "../components/HomeProducts.jsx";
import { Navbaar } from "../components/Navbar.jsx";
import { Footers } from "../components/Footer.jsx";
import axios from "axios";
import { useContext, useEffect, useMemo, useState } from "react";
import { UserContext } from "../UserContext.jsx";
import { toast } from "react-toastify";

function Products() {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [filterProduct, setFilterProduct] = useState([]);
  const [priceLimits, setPriceLimits] = useState({ min: 0, max: 0 });
  const [priceFilter, setPriceFilter] = useState({ min: 0, max: 0 });

  const { products } = useContext(UserContext);

  const uniqueBrands = useMemo(() => {
    if (!products) return [];
    return [...new Set(products.map((item) => item.brand))];
  }, [products]);

  const brandCounts = useMemo(() => {
    if (!products) return {};
    return products.reduce((counts, item) => {
      counts[item.brand] = (counts[item.brand] || 0) + 1;
      return counts;
    }, {});
  }, [products]);

  const hasActiveFilter =
    selectedBrands.length > 0 ||
    (priceLimits.min !== 0 &&
      priceLimits.max !== 0 &&
      (priceFilter.min > priceLimits.min || priceFilter.max < priceLimits.max));

  const fetchFilterProducts = async () => {
    try {
      const params = new URLSearchParams();

      if (selectedBrands.length) {
        params.set("brand", selectedBrands.join(","));
      }
      if (priceFilter.min > priceLimits.min) {
        params.set("minPrice", priceFilter.min.toString());
      }
      if (priceFilter.max < priceLimits.max) {
        params.set("maxPrice", priceFilter.max.toString());
      }

      if (!params.toString()) {
        setFilterProduct([]);
        return;
      }

      const url = `/api/v1/products/filter?${params.toString()}`;
      const res = await axios.get(url);
      if (res.data.success) {
        setFilterProduct(res.data.filterdProducts);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Something went wrong";
      toast.error(errorMsg);
    }
  };

  useEffect(() => {
    if (!products || products.length === 0) return;

    const prices = products.map((item) => item.price || 0);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    setPriceLimits({ min, max });
    setPriceFilter((prev) => ({
      min: prev.min === 0 && prev.max === 0 ? min : Math.max(min, prev.min),
      max: prev.min === 0 && prev.max === 0 ? max : Math.min(max, prev.max),
    }));
  }, [products]);

  useEffect(() => {
    if (!products) return;
    fetchFilterProducts();
  }, [selectedBrands, priceFilter, products]);

  const handleBrandChange = (e) => {
    const { value, checked } = e.target;
    setSelectedBrands((prev) =>
      checked ? [...prev, value] : prev.filter((brand) => brand !== value),
    );
  };

  const resetBrandFilter = () => setSelectedBrands([]);
  const resetPriceFilter = () => setPriceFilter(priceLimits);
  const resetAllFilters = () => {
    setSelectedBrands([]);
    setPriceFilter(priceLimits);
    setFilterProduct([]);
  };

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
                  <button
                    type="button"
                    onClick={resetBrandFilter}
                    className="text-[10px] text-gray-400 underline uppercase"
                  >
                    Reset
                  </button>
                </div>

                <div className="space-y-3">
                  {uniqueBrands?.map((brand) => (
                    <label
                      key={brand}
                      className="flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          value={brand}
                          checked={selectedBrands.includes(brand)}
                          onChange={handleBrandChange}
                          className="w-4 h-4 accent-black border-gray-300 rounded"
                        />
                        <span
                          className={
                            selectedBrands.includes(brand)
                              ? "font-bold text-black"
                              : "text-gray-500"
                          }
                        >
                          {brand}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {brandCounts[brand] || 0}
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
                  <div>
                    <h3 className="font-bold text-xs uppercase tracking-widest text-gray-900">
                      Price
                    </h3>
                    <p className="text-[10px] text-gray-500">
                      {priceFilter.min} - {priceFilter.max} PKR
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetPriceFilter}
                    className="text-[10px] text-gray-400 underline uppercase"
                  >
                    Reset
                  </button>
                </div>

                <div className="px-1 space-y-4">
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">
                      Minimum
                    </label>
                    <input
                      type="range"
                      min={priceLimits.min}
                      max={priceLimits.max}
                      value={priceFilter.min}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setPriceFilter((prev) => ({
                          ...prev,
                          min: Math.min(value, prev.max),
                        }));
                      }}
                      className="w-full mt-2"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">
                      Maximum
                    </label>
                    <input
                      type="range"
                      min={priceLimits.min}
                      max={priceLimits.max}
                      value={priceFilter.max}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setPriceFilter((prev) => ({
                          ...prev,
                          max: Math.max(value, prev.min),
                        }));
                      }}
                      className="w-full mt-2"
                    />
                  </div>
                </div>
                <div className="flex justify-between text-[10px] font-semibold uppercase text-gray-700 mt-4">
                  <span>{priceLimits.min}</span>
                  <span>{priceLimits.max}</span>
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
