import React, { useContext, useEffect } from "react";
import { UserContext } from "../UserContext";

function ViewOrder() {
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
}

export default ViewOrder;
