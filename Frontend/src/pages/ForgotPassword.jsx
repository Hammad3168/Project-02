import axios from "axios";
import { Button, Card, Label, TextInput } from "flowbite-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ForgotPassword() {
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
  });

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlefogetpassword = async (e) => {
    try {
      setLoading(true);
      e.preventDefault();
      const res = await axios.post("/api/v1/users/forget-password", formData);
      if (res.data.success) {
        toast.success(res.data.message);
      }
      setStep(2);
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };
  const handleChangePassword = async (e) => {
    try {
      setLoading(true);
      e.preventDefault();
      const res = await axios.post("/api/v1/users/change-password", formData);
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Somthing went worng";
      toast.error(errorMsg);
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
    <div className="bg-cyan-100">
      {step === 1 ? (
        <div className="flex justify-center items-center h-screen">
          <Card className="max-w-sm w-lg ">
            <form onSubmit={handlefogetpassword}>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="email">Enter Your Email</Label>
                </div>
                <TextInput
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  required
                />
              </div>
              <br />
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
        <div className="flex justify-center h-screen items-center">
          <Card className="max-w-sm w-lg">
            <form onSubmit={handleChangePassword}>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="otp">Enter Resend code</Label>
                </div>
                <TextInput
                  value={formData.otp}
                  onChange={handleChange}
                  name="otp"
                  required
                />
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="password">Enter New Password</Label>
                </div>
                <TextInput
                  value={formData.newPassword}
                  onChange={handleChange}
                  name="newPassword"
                  required
                />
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
      )}
    </div>
  );
}

export default ForgotPassword;
