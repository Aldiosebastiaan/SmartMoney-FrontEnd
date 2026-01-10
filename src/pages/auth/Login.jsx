import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios.js";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // ✅ FIX: handleChange ditambahkan
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      const res = await api.post("/api/auth/login", form);

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      toast.success("Login berhasil");
      navigate("/home");
    } catch (err) {
      if (err.response?.status === 429) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Email atau password salah");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-gray-900 via-gray-800 to-gray-900 text-white font-poppins overflow-hidden relative">
      {/* Background Glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orbs */}
      <motion.div
        className="absolute w-72 h-72 bg-blue-500/30 rounded-full blur-3xl top-10 left-10"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-cyan-400/25 rounded-full blur-3xl bottom-20 right-16"
        animate={{ x: [0, -50, 0], y: [0, -40, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl p-8 w-full max-w-md"
      >
        <h2 className="text-4xl font-bold text-center mb-8 bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          Selamat Datang
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-sm text-white/70">Email</label>
            <div className="flex items-center mt-2 border border-white/20 rounded-lg px-3 py-2 bg-white/5">
              <Mail size={20} className="text-white/50" />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="example@mail.com"
                className="w-full ml-2 bg-transparent outline-none text-white"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-white/70">Password</label>
            <div className="flex items-center mt-2 border border-white/20 rounded-lg px-3 py-2 bg-white/5 relative">
              <Lock size={20} className="text-white/50" />
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full ml-2 bg-transparent outline-none text-white"
                required
              />
              {showPassword ? (
                <EyeOff
                  size={20}
                  className="absolute right-3 text-white/50 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <Eye
                  size={20}
                  className="absolute right-3 text-white/50 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
            type="submit"
            disabled={loading}
            className={`w-full py-3 font-semibold rounded-xl transition-all
              ${
                loading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-linear-to-r from-blue-600 to-blue-500 hover:to-cyan-400"
              }`}
          >
            {loading ? "Loading..." : "Login"}
          </motion.button>
        </form>

        <p className="text-center text-sm text-white/60 mt-6">
          Belum punya akun?{" "}
          <Link to="/register" className="text-blue-300 font-semibold">
            Daftar Sekarang
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
