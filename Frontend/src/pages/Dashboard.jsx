import React, { useState, useContext, useEffect } from "react";
import { Button, Card, Avatar, TextInput, ToggleSwitch } from "flowbite-react";
import {
  HiChartPie,
  HiShoppingBag,
  HiUsers,
  HiClipboardList,
  HiPlus,
  HiSearch,
  HiEye,
  HiPencil,
  HiTrash,
} from "react-icons/hi";
import NewProduct from "../components/NewProduct.jsx";

import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { UserContext } from "../UserContext";
import ViewOrder from "./ViewOrder.jsx";

const SalesChart = () => {
  const data = [
    { date: "2025-10-04", value: 225000 },
    { date: "2025-10-05", value: 45000 },
    { date: "2025-10-06", value: 60000 },
    { date: "2025-10-08", value: 300000 },
  ];

  const maxValue = Math.max(...data.map((d) => d.value));
  const width = 800;
  const height = 300;
  const padding = 60;

  const points = data
    .map((d, i) => {
      const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
      const y =
        height - padding - (d.value / maxValue) * (height - 2 * padding);
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-64">
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={padding}
            y1={padding + (i / 4) * (height - 2 * padding)}
            x2={width - padding}
            y2={padding + (i / 4) * (height - 2 * padding)}
            stroke="#e5e7eb"
            strokeDasharray="4"
          />
        ))}
        <polygon points={areaPoints} fill="rgba(6, 182, 212, 0.2)" />
        <polyline
          points={points}
          fill="none"
          stroke="#06b6d4"
          strokeWidth="3"
        />
        {data.map((d, i) => {
          const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
          const y =
            height - padding - (d.value / maxValue) * (height - 2 * padding);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="6"
              fill="#06b6d4"
              stroke="white"
              strokeWidth="2"
            />
          );
        })}
        {data.map((d, i) => {
          const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
          return (
            <text
              key={i}
              x={x}
              y={height - 15}
              textAnchor="middle"
              className="text-xs fill-gray-500"
            >
              {d.date}
            </text>
          );
        })}
        {[0, 75000, 150000, 225000, 300000].map((val, i) => {
          const y =
            height - padding - (val / maxValue) * (height - 2 * padding);
          return (
            <text
              key={i}
              x={padding - 10}
              y={y + 5}
              textAnchor="end"
              className="text-xs fill-gray-500"
            >
              {val.toLocaleString()}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

const DashboardView = () => {
  const { user, products, orders } = useContext(UserContext);
  const statsData = [
    { title: "Total Users", value: user?.length, icon: HiUsers },
    { title: "Total Products", value: products?.length, icon: HiShoppingBag },
    { title: "Total Orders", value: orders?.length, icon: HiClipboardList },
    { title: "Total Sales", value: "₹602,452.2", icon: HiChartPie },
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, index) => (
          <Card
            key={index}
            className="bg-gradient-to-br from-cyan-500 to-cyan-600 border-none text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-sm font-medium">
                  {stat.title}
                </p>
                <h3 className="text-3xl font-bold text-white mt-1">
                  {stat.value}
                </h3>
              </div>
              <div className="p-3 bg-white/20 rounded-lg">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Sales (Last 30 Days)
        </h3>
        <SalesChart />
      </Card>
    </div>
  );
};

const OrdersView = () => {
  const { orders, fetchOrders } = useContext(UserContext);

  useEffect(() => {
    fetchOrders();
  }, []);

  // Status update handler
  const handleUpdate = async (id, field, value) => {
    try {
      const res = await axios.put(`/api/v1/admin/order/${id}`, {
        [field]: value,
      });
      if (res.data.success) {
        fetchOrders();
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Admin Dashboard - Orders
        </h1>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
          Total: {orders?.length}
        </span>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-4">Order Details</th>
                <th className="px-6 py-4">Payment (TID)</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders?.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition">
                  {/* Order ID & User */}
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">
                      ID: #{order._id.slice(-6)}
                    </div>
                  </td>

                  {/* Payment Method & TID */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800">
                        {order.paymentMethod}
                      </span>
                      <span className="text-blue-600 font-mono text-xs">
                        {order.transactionId || "No TID"}
                      </span>
                    </div>
                  </td>

                  {/* Status Badges */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      {/* Payment Status */}
                      <span
                        className={`px-2 py-1 rounded-full text-[10px] font-bold w-fit ${
                          order.paymentStatus === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        PAYMENT: {order.paymentStatus}
                      </span>
                      {/* Delivery Status */}
                      <span
                        className={`px-2 py-1 rounded-full text-[10px] font-bold w-fit ${
                          order.orderStatus === "Delivered"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        ORDER: {order.orderStatus}
                      </span>
                    </div>
                  </td>

                  {/* Quick Action Selectors */}
                  <td className="px-6 py-4 space-y-2">
                    <select
                      className="block w-full p-1.5 text-xs bg-white border border-gray-300 rounded-md focus:ring-blue-500"
                      value={order.paymentStatus}
                      onChange={(e) =>
                        handleUpdate(order._id, "paymentStatus", e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Paid">Verified (Paid)</option>
                      <option value="Failed">Failed</option>
                    </select>

                    <select
                      className="block w-full p-1.5 text-xs bg-white border border-gray-300 rounded-md focus:ring-green-500"
                      value={order.orderStatus}
                      onChange={(e) =>
                        handleUpdate(order._id, "orderStatus", e.target.value)
                      }
                    >
                      <option value="Placed">Placed</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const UsersView = () => {
  const { user } = useContext(UserContext);
  const [isAdmin, setIsAdmin] = useState(user?.role === "admin");

  const handleToggle = async () => {
    try {
      const newRole = !isAdmin ? "admin" : "user";

      const res = await axios.put("/api/v1/users/profile", {
        role: newRole,
      });

      if (res.data.success) {
        setIsAdmin(!isAdmin);
        toast.success(`This user is now ${newRole}`);
      }
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };
  const [usersData, setUsersData] = useState(null);

  useEffect(() => {
    const getAllUsers = async () => {
      try {
        const res = await axios.get("/api/v1/users");
        if (res.data.success) {
          setUsersData(res.data.allUsers);
        }
      } catch (error) {
        const errorMsg = error.response?.data?.message || "Somting went worng";
        toast.error(errorMsg);
      }
    };
    getAllUsers();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
      <p className="text-gray-600">View and manage registered users</p>
      <TextInput
        icon={HiSearch}
        placeholder="Search Users..."
        className="max-w-md"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {usersData?.map((user) => (
          <Card key={user._id} className="bg-cyan-50 border-cyan-100">
            <div className="flex items-center space-x-4">
              <Avatar img={""} size="lg" rounded />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user.fullName}
                </p>
                <p className="text-sm text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Link to={"/profile"}>
                <Button size="sm" color="light" className="flex-1">
                  <HiPencil className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <Link to={`/order/view`}>
                <Button size="sm" color="dark" className="flex-1 bg-gray-900">
                  <HiEye className="w-4 h-4 mr-2" />
                  Show Orders
                </Button>
              </Link>
            </div>
            <div>
              <ToggleSwitch
                checked={isAdmin}
                onChange={handleToggle}
                label="Admin"
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const ProductsView = () => {
  const { products, fetchProducts } = useContext(UserContext);
  const [loadingProducts, setLoadingProducts] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      setLoadingProducts(true);
      await fetchProducts();
      setLoadingProducts(false);
    };
    loadProducts();
  }, []);

  const handleDeleteProduct = async (id) => {
    try {
      const res = await axios.delete(`/api/v1/products/${id}`);
      if (res.data.success) {
        toast.success("Product deleted successfully");
        await fetchProducts();
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Something went wrong";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Product Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your store products, view by category and edit product
            details.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">
          Total Products: {products?.length || 0}
        </span>
      </div>

      <div className="bg-white shadow-sm rounded-xl border border-gray-200 p-4">
        {loadingProducts ? (
          <div className="flex justify-center items-center py-10 text-gray-500">
            Loading products...
          </div>
        ) : products?.length ? (
          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-3">
            {products.map((product) => (
              <Card key={product._id} className="border-gray-200 shadow-sm">
                <div className="flex flex-col h-full">
                  <div className="relative overflow-hidden rounded-3xl bg-gray-100 aspect-[4/3]">
                    <img
                      src={product.images?.[0]?.url}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="mt-2 flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-700">
                    <span className="font-semibold text-black">
                      Rs {product.price}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2 py-1 text-xs uppercase tracking-widest">
                      {product.category}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Link to={`/products/${product._id}/view`}>
                      <Button size="sm" color="gray" className="!px-4">
                        View
                      </Button>
                    </Link>
                    <Link to={`/products/${product._id}/edit`}>
                      <Button size="sm" color="light" className="!px-4">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      color="failure"
                      className="!px-4"
                      onClick={() => handleDeleteProduct(product._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            No products found. Add a product from the Add Product tab.
          </div>
        )}
      </div>
    </div>
  );
};

const AddProductView = () => <NewProduct />;

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cartCount] = useState(1);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView />;
      case "orders":
        return <OrdersView />;
      case "users":
        return <UsersView />;
      case "products":
        return <ProductsView />;
      case "add-product":
        return <AddProductView />;
      default:
        return <DashboardView />;
    }
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: HiChartPie },
    { id: "add-product", label: "Add Product", icon: HiPlus },
    { id: "products", label: "Products", icon: HiShoppingBag },
    { id: "users", label: "Users", icon: HiUsers },
    { id: "orders", label: "Orders", icon: HiClipboardList },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile top bar */}
      <header className="md:hidden fixed inset-x-0 top-0 z-30 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100"
        >
          <span className="sr-only">Toggle sidebar</span>
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <p className="text-base font-semibold text-gray-900">Admin Dashboard</p>
        <div className="h-8 w-8" />
      </header>

      {/* Overlay for mobile sidebar */}
      <div
        className={`fixed inset-0 z-20 bg-black/20 transition-opacity md:hidden ${isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform overflow-y-auto bg-white border-r border-gray-300 transition-transform duration-300 md:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "max-md:-translate-x-full"}`}
      >
        <div className="h-full px-3 pb-4 pt-20 md:pt-6 bg-white">
          <ul className="space-y-2 font-medium">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`flex items-center w-full p-3 rounded-lg transition-all duration-200 ${isActive ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30" : "text-gray-900 hover:bg-gray-100"}`}
                  >
                    <item.icon
                      className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`}
                    />
                    <span className="ml-3">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen md:pl-64 pt-20 md:pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 pb-8">
          <div className="rounded-lg bg-white p-3 shadow-sm md:p-6">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
