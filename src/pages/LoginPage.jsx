
import React, { useState } from "react";
import axios from "axios";
import { base_url } from "../components/utils";
import toast from "react-hot-toast";

import {
  FiMail,
  FiLock,
  FiShield,
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
  FiLoader,
  FiKey,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
axios.defaults.withCredentials=true
const LoginPage = () => {
  const [otpSended, setOtpSended] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const [logincred, setLoginCred] = useState({
    email: "",
    password: "",
  });

  const [verifyotp, setVerifyOtp] = useState("");

  // Send OTP
  const handelVerify = async () => {
    try {
      if (!logincred.email.trim() || !logincred.password.trim()) {
        toast.error("Email and password are required");
        return;
      }

      setLoading(true);

      const response = await axios.post(
        `${base_url}/admin/auth/sendotp`,
        logincred
      );

      const data = response.data;

      if (data.success) {
        toast.success("OTP sent successfully");
        setOtpSended(true);
      } else {
        toast.error(data.message || "Unable to send OTP");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Verify Hexadecimal OTP
  const verifyOtpSubmit = async () => {
    try {
      if (!verifyotp.trim()) {
        toast.error("Please enter OTP");
        return;
      }

      // Validate hexadecimal string
      if (!/^[0-9a-fA-F]+$/.test(verifyotp)) {
        toast.error("Enter a valid hexadecimal OTP");
        return;
      }

      setLoading(true);

      const response = await axios.post(
        `${base_url}/admin/auth/verifyotp`,
        {
          ...logincred,
          otp: verifyotp,
        },
      );

      const data = response.data;

      if (data.success) {
        toast.success(data.message || "Login successful");
           navigate("/")
      } else {
        toast.error(data.message || "Invalid OTP");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "OTP verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">

      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-600/20 mb-4">
            <FiShield size={30} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Welcome Back
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Securely access your account
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-200/70 p-7 sm:p-9">

          {/* Steps */}
          <div className="flex items-center gap-3 mb-8">
            <div
              className={`flex items-center justify-center h-9 w-9 rounded-full text-sm font-semibold ${
                !otpSended
                  ? "bg-blue-600 text-white"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {otpSended ? <FiCheckCircle /> : "1"}
            </div>

            <div className="h-1 flex-1 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full bg-blue-600 transition-all duration-500 ${
                  otpSended ? "w-full" : "w-0"
                }`}
              />
            </div>

            <div
              className={`flex items-center justify-center h-9 w-9 rounded-full text-sm font-semibold ${
                otpSended
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              2
            </div>
          </div>

          {!otpSended ? (
            <>
              <div className="mb-7">
                <h2 className="text-xl font-bold text-slate-900">
                  Sign in to your account
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Enter your credentials to receive an OTP.
                </p>
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="username"
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    value={logincred.email}
                    onChange={(e) =>
                      setLoginCred((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-7">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                  <input
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    value={logincred.password}
                    onChange={(e) =>
                      setLoginCred((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handelVerify();
                    }}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                onClick={handelVerify}
                disabled={loading}
                className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" size={18} />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    Continue
                    <FiArrowRight size={18} />
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setOtpSended(false);
                  setVerifyOtp("");
                }}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 mb-6 transition"
              >
                <FiArrowLeft size={17} />
                Back to login
              </button>

              <div className="text-center mb-7">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-50 text-blue-600 mb-4">
                  <FiKey size={29} />
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  Verify OTP
                </h2>

                <p className="text-sm text-slate-500 mt-2 leading-6">
                  Enter the hexadecimal verification code sent to
                  <br />
                  <span className="font-semibold text-slate-800">
                    {logincred.email}
                  </span>
                </p>
              </div>

              {/* Hex OTP Input */}
              <div className="mb-7">
                <label className="block text-sm font-semibold text-slate-700 mb-3 text-center">
                  Enter hexadecimal OTP
                </label>

                <input
                  type="text"
                  placeholder="e.g. a3f91c"
                  autoFocus
                  autoComplete="one-time-code"
                  spellCheck={false}
                  className="w-full h-14 text-center tracking-[5px]  text-xl font-bold font-mono rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition"
                  value={verifyotp}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/[^0-9a-fA-F]/g, "")
                      .toLowerCase();

                    setVerifyOtp(value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") verifyOtpSubmit();
                  }}
                />

                <p className="text-xs text-slate-400 text-center mt-3">
                  Only hexadecimal characters (0-9, A-F) are accepted.
                </p>
              </div>

              {/* Verify Button */}
              <button
                onClick={verifyOtpSubmit}
                disabled={loading || !verifyotp}
                className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" size={18} />
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify & Login
                    <FiArrowRight size={18} />
                  </>
                )}
              </button>
            </>
          )}

          <div className="mt-7 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
              <FiShield size={14} />
              Secure OTP-based authentication
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
