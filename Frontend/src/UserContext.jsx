import { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { debounce } from "lodash";

export const UserContext = createContext({});

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState();
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(null);
  const [orders, setOrders] = useState([]);

  const fetchUser = async () => {
    try {
      const res = await axios.get("/api/v1/users/me");
      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch (error) {
      setUser(null);
      console.error("Context Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add Favorites
  const toggleFavorite = async (productId) => {
    try {
      const res = await axios.post("/api/v1/users/favorite", {
        productId,
      });

      if (res.data.success) {
        if (res.data.message.includes("Added")) {
          toast.success("Add to favorites");
        } else {
          toast.success("Romoved from favorites");
        }
      }
    } catch (err) {
      console.log("Toggle Error:", err);
    }
  };

  const addToCart = async (productId) => {
    try {
      const res = await axios.post("/api/v1/cart/add", { productId });
      if (res.data.success) {
        setCart(res.data.cart);
        toast.success(res.data.message);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };
  const fetchCart = async () => {
    try {
      const res = await axios.get("/api/v1/cart");
      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (error) {
      console.error("Context Fetch Error:", error);
    }
  };
  const updateQuantity = async (productId, newQuantity) => {
    try {
      const res = await axios.put("/api/v1/cart/update", {
        productId,
        newQuantity,
      });

      if (res.data.success) {
        setCart(res.data.cart);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };
  const debounceUpdate = useCallback(
    debounce((productId, quantity) => {
      updateQuantity(productId, quantity);
    }, 500),
    [],
  );

  const handleupdateQty = (id, action) => {
    setCart((prev) => {
      const updatedItems = prev.items.map((item) => {
        if (item.productId._id === id) {
          const newQty =
            action === "inc" ? item.quantity + 1 : item.quantity - 1;
          debounceUpdate(id, newQty);

          return { ...item, quantity: newQty };
        }
        return item;
      });
      return { ...prev, items: updatedItems };
    });
  };

  const removeItem = async (productId) => {
    try {
      const res = await axios.delete(`/api/v1/cart/remove/${productId}`);
      console.log(res.data.updatedCart);
      if (res.data.success) {
        setCart(res.data.updatedCart);

        toast.success(res.data.message);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get("/api/v1/products");
      if (res.data.success) {
        setProducts(res.data.allProducts);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get("/api/v1/admin/orders");
      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somting went worng";
      toast.error(errorMsg);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchUser();
    fetchCart();
    fetchProducts();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        fetchUser,
        fetchProducts,
        setProducts,
        products,
        loading,
        toggleFavorite,
        fetchCart,
        updateQuantity,
        cart,
        handleupdateQty,
        removeItem,
        addToCart,
        orders,
        fetchOrders,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
