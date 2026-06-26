import { Button, Card, FloatingLabel, Label, TextInput } from "flowbite-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

export function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [step, setStep] = useState(1);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      if (timer === 0) {
        setCanResend(true);
      }
    }
    return () => {
      clearInterval(interval);
    };
  }, [step, timer]);

  const handleSignup = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      const res = await axios.post("/api/v1/users/signup", formData);
      if (res.data.success) {
        toast.success(res.data.message);
        setUserId(res.data.userId);
      }
      setStep(2);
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
  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/v1/users/verify-otp", { userId, otp });
      if (res.data.success) {
        toast.success("Verified! Now you can login");
        navigate("/login");
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng!";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };
  const handleResendOtp = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/v1/users/resend-otp", { userId });
      if (res.data.success) {
        toast.success(res.data.message);
        setTimer(60);
        setCanResend(false);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      {step === 1 ? (
        <div className="items-center h-screen flex justify-center bg-cyan-100">
          <Card className="max-w-md w-lg">
            <h1 className="text-cyan-600 text-4xl">Sign Up</h1>
            <form onSubmit={handleSignup} className="flex flex-col gap-4">
              <div className="mb-2 block">
                <FloatingLabel
                  onChange={handleChange}
                  id="username"
                  name="username"
                  type="text"
                  required
                  variant="outlined"
                  label="Username"
                />
              </div>

              <div className="mb-2 block">
                <FloatingLabel
                  name="email"
                  onChange={handleChange}
                  id="email"
                  type="email"
                  required
                  variant="outlined"
                  label="Your Email"
                />
              </div>

              <div className="mb-2 block">
                <FloatingLabel
                  name="password"
                  onChange={handleChange}
                  id="password"
                  type="password"
                  required
                  variant="outlined"
                  label="Your Password"
                />
              </div>
              <div className="text-[15px] text-end text-gray-700">
                Already have an account{" "}
                <Link className="text-red-600" to={"/login"}>
                  Login
                </Link>
              </div>
              <div className="text-[12px] text-center text-gray-600">
                Forgot to verify?{" "}
                <Link className="text-blue-600 hover:underline" to={"/verify-email"}>
                  Verify Now
                </Link>
              </div>

              <Button type="submit" disabled={loading}>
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
          </Card>
        </div>
      ) : (
        <div className="flex items-center h-screen justify-center bg-cyan-100">
          <Card className="max-w-sm w-lg">
            <form onSubmit={handleVerify}>
              <div className="mb-2 block">
                <FloatingLabel
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  name="otp"
                  required
                  variant="outlined"
                  label="Your OTP"
                />
              </div>
              <br />
              <div className="ms-8 mb-1 flex justify-end">
                <div className="me-2 text-sm">
                  Didn't recive OTP? {timer > 0 && `wait ${timer}s`}
                </div>
                <button
                  onClick={handleResendOtp}
                  disabled={!canResend}
                  className="text-sm border-none text-red-500 cursor-pointer"
                >
                  Resend OTP
                </button>
              </div>
              <br />
              <Button className="w-83" type="submit" disabled={loading}>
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
          </Card>
        </div>
      )}
    </div>
  );
}

{
  /* <div className="h-8 w-8 animate-spin rounded-full border-4 border-solid border-bluel-600 border-t-transparent"></div>; */
}

{
  /* // <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded">
//   <svg className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"
//   viewBox="0 0 24 24"></svg>
//   processing...
// </button> */
}
