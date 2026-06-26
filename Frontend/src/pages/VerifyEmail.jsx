import { Button, Card, FloatingLabel } from "flowbite-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

export function VerifyEmail() {
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState(null);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [step, setStep] = useState(1);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      if (timer === 0 && step === 2) {
        setCanResend(true);
      }
    }
    return () => {
      clearInterval(interval);
    };
  }, [step, timer]);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/v1/users/verify-email", { email });
      if (res.data.success) {
        toast.success(res.data.message);
        setUserId(res.data.userId);
        setStep(2);
        setTimer(60);
        setCanResend(false);
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "Something went wrong";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/v1/users/verify-otp", { userId, otp });
      if (res.data.success) {
        toast.success("Email verified successfully! You can now login");
        navigate("/login");
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Something went wrong";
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
      const errorMsg = error.response?.data?.message || "Something went wrong";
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
            <h1 className="text-cyan-600 text-3xl mb-4">Verify Email</h1>
            <p className="text-gray-600 text-sm mb-6">
              Enter the email address associated with your account to verify it.
            </p>
            <form onSubmit={handleRequestOtp} className="flex flex-col gap-4">
              <div className="mb-2 block">
                <FloatingLabel
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  type="email"
                  required
                  variant="outlined"
                  label="Your Email"
                />
              </div>

              <div className="text-[13px] text-end text-gray-700">
                Already verified? <Link className="text-blue-600 hover:underline" to="/login">
                  Login
                </Link>
              </div>

              <Button type="submit" disabled={loading}>
                {loading ? (
                  <div className="flex justify-center items-center gap-1">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-white border-t-transparent"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  "Send OTP"
                )}
              </Button>
            </form>
          </Card>
        </div>
      ) : (
        <div className="flex items-center h-screen justify-center bg-cyan-100">
          <Card className="max-w-sm w-lg">
            <h1 className="text-cyan-600 text-2xl mb-4">Enter OTP</h1>
            <p className="text-gray-600 text-sm mb-4">
              We've sent an OTP to <strong>{email}</strong>
            </p>
            <form onSubmit={handleVerify}>
              <div className="mb-4 block">
                <FloatingLabel
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  name="otp"
                  required
                  variant="outlined"
                  label="Your OTP"
                />
              </div>

              <div className="ms-2 mb-4 flex justify-between text-sm">
                <div>
                  {timer > 0 ? (
                    <span className="text-gray-600">
                      Resend in <strong>{timer}s</strong>
                    </span>
                  ) : (
                    <span className="text-gray-600">Didn't receive OTP?</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={!canResend || loading}
                  className={`text-sm cursor-pointer ${
                    canResend ? "text-blue-600 hover:underline" : "text-gray-400"
                  }`}
                >
                  Resend
                </button>
              </div>

              <Button className="w-full" type="submit" disabled={loading}>
                {loading ? (
                  <div className="flex justify-center items-center gap-1">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-white border-t-transparent"></div>
                    <span>Verifying...</span>
                  </div>
                ) : (
                  "Verify OTP"
                )}
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
