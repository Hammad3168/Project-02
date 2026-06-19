import { Button, Card, Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext } from "react";
import { UserContext } from "../UserContext";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");

  const { fetchUser, fetchCart } = useContext(UserContext);

  const handleLogin = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      const res = await axios.post("/api/v1/users/login", formData);
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/");
      }
      await fetchUser();
      await fetchCart();
    } catch (error) {
      const errMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  return (
    <div>
      <div className="items-center h-screen flex justify-center bg-cyan-100">
        <Card className="max-w-md w-lg">
          <h1 className="text-cyan-600 text-4xl">Login</h1>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="username">Your username</Label>
              </div>
              <TextInput
                onChange={handleChange}
                id="username"
                name="username"
                type="text"
              />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password">Your Password</Label>
              </div>
              <TextInput
                onChange={handleChange}
                id="password"
                name="password"
                type="text"
                required
              />
            </div>
            <div className="ms-8 mb-1 flex justify-end">
              <div className="me-2 text-sm">Forget Password?</div>
              <Link
                to={"/forgot-password"}
                className="text-sm text-red-500 cursor-pointer"
              >
                Click Here
              </Link>
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <div className="flex justify-center items-center gap-1">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-white border-t-transparent"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Login;
