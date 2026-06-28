import { FloatingLabel, ToggleSwitch } from "flowbite-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import { UserContext } from "../UserContext.jsx";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import defaultProfile from "../assets/defaultProfile.jpg";

export default function Profile() {
  const { user, fetchUser } = useContext(UserContext);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("fullName", data.fullName);
      formData.append("phoneNo", data.phoneNo);
      formData.append("city", data.city);
      formData.append("address", data.address);
      formData.append("username", data.username);

      if (data.profileImage && data.profileImage[0]) {
        formData.append("profileImage", data.profileImage[0]);
      }

      const res = await axios.put("/api/v1/users/profile", formData);
      if (res.data.success) {
        setIsEditing(false);

        fetchUser();
        toast.success(res.data.message);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    }
  };
  const { ref: registerRef, ...rest } = register("profileImage");
  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="flex min-h-screen bg-cyan-100">
      {/* Main Content */}
      <div className="flex-1 p-4 md:p-12">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="max-w-4xl w-full mx-auto bg-white rounded-3xl shadow-sm p-6 md:p-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 w-full md:w-auto">
                <div className="relative flex-shrink-0">
                  <img
                    src={user?.profileImage?.url || defaultProfile}
                    alt="Profile Image"
                    className="w-20 h-20 rounded-full object-cover"
                  />

                  <div>
                    <input
                      type="file"
                      className="hidden"
                      {...rest}
                      ref={(e) => {
                        registerRef(e);
                        fileInputRef.current = e;
                      }}
                      disabled={!isEditing}
                    />
                    <div
                      onClick={handleClick}
                      className="bg-blue-600 text-white text-sm hover:bg-blue-800 p-1 rounded-lg mt-3 cursor-pointer"
                    >
                      Edit Picture
                    </div>
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {user?.fullName}
                  </h2>
                  <p className="text-gray-500 text-sm">{user?.email}</p>
                </div>
              </div>
              {isEditing ? (
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="border border-gray-300 px-6 py-2 rounded-lg font-medium hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  {isEditing && (
                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-cyan-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-cyan-700"
                    >
                      Save
                    </button>
                  )}
                </div>
              ) : (
                <div>
                  {!user ? (
                    <div></div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(true);
                      }}
                      className="w-full sm:w-auto bg-blue-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Edit
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {/* Full Name */}
              <div className="space-y-2">
                <FloatingLabel
                  variant="filled"
                  {...register("fullName", {})}
                  defaultValue={user?.fullName}
                  disabled={!isEditing}
                  className="bg-lime-100"
                  type="text"
                  label="Full name"
                />
                {errors.fullName && isEditing && (
                  <div className="text-red-400 text-sm">
                    {errors.fullName.message}
                  </div>
                )}
              </div>

              {/* UserName */}
              <div className="space-y-2">
                <FloatingLabel
                  variant="filled"
                  {...register("username", {})}
                  defaultValue={user?.username}
                  disabled={!isEditing}
                  className="bg-lime-100"
                  type="text"
                  label="Username"
                ></FloatingLabel>
                {errors.username && isEditing && (
                  <div className="text-red-400 text-sm">
                    {errors.username.message}
                  </div>
                )}
              </div>

              {/* Gender Dropdown */}
              <div className="space-y-2">
                <FloatingLabel
                  variant="filled"
                  disabled
                  className="bg-lime-100"
                  defaultValue={user?.email}
                  type="email"
                  required
                  label="Email"
                ></FloatingLabel>
              </div>

              {/* Country Dropdown */}
              <div className="space-y-2">
                <FloatingLabel
                  variant="filled"
                  {...register("address")}
                  defaultValue={user?.address}
                  disabled={!isEditing}
                  className="bg-lime-100"
                  type="text"
                  required
                  label="Address"
                ></FloatingLabel>
              </div>

              {/* Language Dropdown */}
              <div className="space-y-2">
                <FloatingLabel
                  variant="filled"
                  {...register("city")}
                  defaultValue={user?.city}
                  disabled={!isEditing}
                  className="bg-lime-100"
                  type="text"
                  required
                  label="City"
                ></FloatingLabel>
              </div>

              {/* Time Zone Dropdown */}
              <div className="space-y-2">
                <FloatingLabel
                  variant="filled"
                  {...register("phoneNo")}
                  defaultValue={user?.phoneNo}
                  disabled={!isEditing}
                  className="bg-lime-100"
                  type="number"
                  required
                  label="Phone Number"
                ></FloatingLabel>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
