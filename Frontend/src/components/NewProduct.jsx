import React, { useState } from "react";
import { FloatingLabel, FileInput, Label, Button } from "flowbite-react";

import { HiPlusCircle, HiCollection } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
function NewProduct() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("price", data.price);
      formData.append("brand", data.brand);
      formData.append("category", data.category);
      formData.append("description", data.description);

      if (data.images && data.images.length > 0) {
        for (let i = 0; i < data.images.length; i++) {
          formData.append("images", data.images[i]);
        }
      }
      setLoading(true);
      const res = await axios.post("/api/v1/products/new", formData);
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/");
        reset();
      }
      console.log(formData);
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-white mx-20">
        <div className="flex items-center gap-2 mb-4">
          <HiPlusCircle className="text-cyan-600 text-3xl" />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Add Product</h2>
            <p className="text-gray-500 text-sm">Enter product details below</p>
          </div>
        </div>
        <form
          className="grid grid-cols-1 gap-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Product Name */}
          <div className="relative">
            <FloatingLabel
              variant="filled"
              label="Product Name"
              {...register("name")}
            />
          </div>

          {/* Price */}
          <div>
            <FloatingLabel
              variant="filled"
              label="Price ($)"
              {...register("price")}
              type="number"
            />
          </div>

          {/* Brand & Category in Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FloatingLabel
              variant="filled"
              label="Brand"
              {...register("brand")}
            />
            <FloatingLabel
              variant="filled"
              {...register("category")}
              label="Category"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-2 block uppercase tracking-wider">
              Description
            </label>
            <textarea
              rows="4"
              {...register("description")}
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-cyan-500 focus:border-cyan-500"
              placeholder="Write product details..."
            ></textarea>
          </div>

          {/* Flowbite File Input with Icon */}
          <div id="fileUpload" className="w-full">
            <div className="mb-2 block">
              <Label
                htmlFor="file"
                value="Upload Product Images"
                itemType="file"
                className="flex items-center gap-2"
              >
                <HiCollection className="text-cyan-600" /> Image Gallery
              </Label>
            </div>
            <FileInput id="file" {...register("images")} multiple />
          </div>
          <Button
            type="submit"
            className="bg-cyan-600 enabled:hover:bg-cyan-700 transition-all duration-300 py-1"
            disabled={loading}
          >
            {loading ? (
              <div className="flex justify-center items-center gap-1">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-white border-t-transparent"></div>
                <span>Processing...</span>
              </div>
            ) : (
              "Submit"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default NewProduct;
