import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import SingleProductCard from "./SingleProductCard";
import { Spinner } from "flowbite-react";

export function ProductCards({ gridCols, filterProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("/api/v1/products");
        if (res.data.success) {
          setProducts(res.data.allProducts);
        }
      } catch (error) {
        const errorMsg =
          error.response?.data?.message || "Somthing went worng!";
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <Spinner
        className="flex justify-center items-center gap-1"
        aria-label="hello"
      />
    );
  }
  return (
    <div>
      {filterProduct && filterProduct.length > 0 ? (
        <div
          className={`grid ${gridCols || "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"} gap-2`}
        >
          {filterProduct.map((item) => (
            <SingleProductCard item={item} key={item._id} />
          ))}
        </div>
      ) : (
        <div
          className={`grid ${gridCols || "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"} gap-2`}
        >
          {products?.map((item) => (
            <SingleProductCard item={item} key={item._id} />
          ))}
        </div>
      )}
    </div>
  );
}
