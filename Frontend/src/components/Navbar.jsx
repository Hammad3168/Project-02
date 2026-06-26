import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

import { HiChevronDown } from "react-icons/hi";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../UserContext";
import axios from "axios";
import { toast } from "react-toastify";
import defaultProfile from "../assets/defaultProfile.jpg";
import { IoLogoXing } from "react-icons/io";

export function Navbaar() {
  const { user, fetchUser, cart } = useContext(UserContext);
  const handleClick = async () => {
    try {
      const res = await axios.delete("/api/v1/users/logout");
      if (res.data.success) {
        toast.success("Logout successfully");
      }
      await fetchUser();
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    }
  };

  return (
    <div className=" font-inter  w-full mx-auto px-4 mt-1 bg-[#f8f9fa]">
      <div className="flex justify-between">
        <p className="hidden text-gray-600 text-sm sm-1 sm:flex items-center gap-1 ">
          English <HiChevronDown />| USD <HiChevronDown /> | Contact Us 0309
          8877665
        </p>
        <p className="block sm:hidden text-sm text-gray-600">
          Contact Us 0309 8877665
        </p>
        <p className="hidden sm:block text-gray-600 text-sm  mb-1">
          Free delivery on order over
          <span className="text-orange-600"> Rs.5000</span>
        </p>
      </div>
      <Navbar fluid className="border-t-1">
        <NavbarBrand href="/">
          <div>
            <img
              className="w-10 h-10"
              src="./src/assets/logo.png"
              alt="logo Image"
            />
          </div>
          <span className="self-center whitespace-nowrap text-xl font-bold dark:text-white">
            UrbanWear
          </span>
        </NavbarBrand>
        <div className="flex md:order-2">
          <div className="flex justify-center items-center gap-3 me-5">
            <div className="relative hidden md:block">
              <Link to={"/favorites"}>
                <FaRegHeart size={25} />
                <span className="absolute -top-3 -right-2 bg-black rounded-full text-center text-white text-sm h-5 w-5">
                  {user?.favorites?.length || 0}
                </span>
              </Link>
            </div>
            <div>
              {!user ? (
                <Link to={"/login"}>
                  <IoCartOutline className="md:text-4xl text-3xl" />
                </Link>
              ) : (
                <Link to={"/add-cart"}>
                  <div className="relative">
                    <IoCartOutline className="text-3xl md:text-4xl lg:text-[50px]" />
                    <span className="absolute -top-2 -right-2 bg-black rounded-full text-center text-white text-sm h-5 w-5">
                      {cart?.items?.length}
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>

          <Dropdown
            arrowIcon={false}
            inline
            label={
              <img
                src={user?.profileImage?.url || defaultProfile}
                alt="User Profile"
                className="w-12 h-12 rounded-full object-cover"
              />
            }
          >
            <DropdownHeader>
              <span className="block text-sm">{user?.fullName}</span>
              <span className="block truncate text-sm font-medium">
                {user?.email}
              </span>
            </DropdownHeader>

            <Link to={"/profile"}>
              <DropdownItem>Profile</DropdownItem>
            </Link>
            <Link to={"/favorites"}>
              <DropdownItem>Favorite Products</DropdownItem>
            </Link>
            <DropdownDivider />
            {user ? (
              <Link onClick={handleClick}>
                <DropdownItem>Logout</DropdownItem>
              </Link>
            ) : (
              <Link to={"/signup"}>
                <DropdownItem>Signup</DropdownItem>
              </Link>
            )}
          </Dropdown>
          <NavbarToggle />
        </div>
        <NavbarCollapse>
          <Link to={"/"}>
            <NavbarLink className="font-poppins text-black font-bold">
              Home
            </NavbarLink>
          </Link>
          <Link to={"/products"}>
            <NavbarLink className="font-poppins font-bold">Products</NavbarLink>
          </Link>
          {user?.role === "admin" && user ? (
            <Link to={"/dashboard"}>
              <NavbarLink className="font-poppins font-bold">
                Dashboard
              </NavbarLink>
            </Link>
          ) : (
            ""
          )}
          <Link to={"/pricing"}>
            <NavbarLink className="font-poppins font-bold">Pricing</NavbarLink>
          </Link>
          <Link to="/contact-us">
            <NavbarLink className="font-poppins font-bold">Contact</NavbarLink>
          </Link>
        </NavbarCollapse>
      </Navbar>
    </div>
  );
}
