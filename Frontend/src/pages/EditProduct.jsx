import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useForm } from "react-hook-form";
import { FloatingLabel, FileInput, Label, Button } from "flowbite-react";
import { FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { HiCollection } from "react-icons/hi";
import { UserContext } from "../UserContext";

function EditProduct() {
  const [productData, setProductData] = useState(null);
  const { productId } = useParams();
  const [existingImages, setExistingImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [deleteIds, setDeleteIds] = useState([]);
  const navigate = useNavigate();
  const { fetchProducts } = useContext(UserContext);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`/api/v1/products/${productId}`);
        if (res.data.success) {
          setProductData(res.data.product);
          setExistingImages(res.data.product.images);
        }
      } catch (error) {
        const errorMsg = error.response?.data?.message || "Somting went worng!";
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, []);

  if (!productData) {
    return <div>Loading...</div>;
  }
  // gpt seccion
  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    if (existingImages.length + newFiles.length + files.length > 5) {
      return toast.error("Maximum 5 images allowed!");
    }
    setNewFiles([...newFiles, ...files]);
  };

  const removeExisting = (imgObj) => {
    setExistingImages(
      existingImages?.filter((img) => img.public_id !== imgObj.public_id),
    );
    setDeleteIds([...deleteIds, imgObj.public_id]);
  };
  console.log(deleteIds);

  const onSubmit = async (data) => {
    try {
      const uploadPromises = newFiles.map(async (file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "products");
        const res = await axios
          .post("https://api.cloudinary.com/v1_1/diaukzxdz/image/upload", data)
          .catch((err) => {
            console.log(err.response.data);
            throw err;
          });
        return { url: res.data.secure_url, public_id: res.data.public_id };
      });
      const uploadImages = await Promise.all(uploadPromises);
      const finalImages = [...existingImages, ...uploadImages];
      const finalData = {
        ...data,
        images: finalImages,
        deletePublicIds: deleteIds,
      };

      const finalRes = await axios.put(
        `/api/v1/products/${productId}`,
        finalData,
      );
      fetchProducts();
      toast.success(finalRes.data.message);
      navigate("/dashboard");
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng!";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <div className="bg-white w-5xl border rounded-lg border-gray-300 p-3 pb-0 shadow-lg ">
        <div className="flex items-center  gap-2 mb-2">
          <FaEdit className="text-cyan-600 text-3xl" />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Edit Product</h2>
          </div>
        </div>
        <form
          className="grid grid-cols-1 gap-2"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Product Name */}
          <div className="relative">
            <FloatingLabel
              defaultValue={productData.name}
              variant="filled"
              label="Product Name"
              {...register("name")}
            />
          </div>

          {/* Price */}
          <div>
            <FloatingLabel
              defaultValue={productData.price}
              variant="filled"
              label="Price ($)"
              {...register("price")}
              type="number"
            />
          </div>

          {/* Brand & Category in Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <FloatingLabel
              defaultValue={productData.brand}
              variant="filled"
              label="Brand"
              {...register("brand")}
            />
            <FloatingLabel
              variant="filled"
              defaultValue={productData.category}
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
              defaultValue={productData.description}
              {...register("description")}
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-cyan-500 focus:border-cyan-500"
              placeholder="Write product details..."
            ></textarea>
          </div>

          {/* Flowbite File Input with Icon */}
          <div className="flex flex-warp gap-3 p-4">
            {existingImages?.map((img, index) => (
              <div key={index} className="relative">
                <img
                  src={img.url}
                  alt="product"
                  className="w-20 h-20 object-contain"
                ></img>
                <button
                  type="button"
                  onClick={() => removeExisting(img)}
                  className="absolute -top-2  -right-2 rounded-full w-6 h-6 flex items-center justify-center hover:bg-gray-400 shadow-md transition-all text-white bg-gray-500 text-xs px-1"
                >
                  <span className="text-xs font-bold">x</span>
                </button>
              </div>
            ))}
          </div>
          <div id="fileUpload" className="w-full">
            <div className="mb-2 block">
              <Label
                htmlFor="file"
                itemType="file"
                className="flex items-center gap-2"
              >
                <HiCollection className="text-cyan-600" /> Image Gallery
              </Label>
            </div>
            <FileInput
              id="file"
              {...register("images")}
              onChange={(e) => {
                register("images").onChange(e);
                handleChange(e);
              }}
              multiple
            />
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

export default EditProduct;
