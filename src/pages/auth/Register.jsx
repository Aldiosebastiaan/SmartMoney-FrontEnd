import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        nama: form.nama,
        email: form.email,
        password: form.password,
      });
      toast.success("Registrasi berhasil!");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Gagal registrasi!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-gray-900 via-gray-800 to-gray-900 text-white font-poppins overflow-hidden relative">
      {/* === Background Glow === */}
      <motion.div
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated Background Orbs */}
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

      {/* === Register Card === */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl p-8 w-full max-w-md"
      >
        <h2 className="text-4xl font-bold text-center mb-8 bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-lg">
          Daftar Akun
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">
          {/* Nama */}
          <div>
            <label className="text-sm font-medium text-white/70">Nama Lengkap</label>
            <div className="flex items-center mt-2 border border-white/20 rounded-lg px-3 py-2 bg-white/5">
              <User size={20} className="text-white/50" />
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                type="text"
                placeholder="Nama lengkap kamu"
                className="w-full ml-2 bg-transparent outline-none text-white placeholder-white/40"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-white/70">Email</label>
            <div className="flex items-center mt-2 border border-white/20 rounded-lg px-3 py-2 bg-white/5">
              <Mail size={20} className="text-white/50" />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="example@mail.com"
                className="w-full ml-2 bg-transparent outline-none text-white placeholder-white/40"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-white/70">Password</label>
            <div className="flex items-center mt-2 border border-white/20 rounded-lg px-3 py-2 bg-white/5 relative">
              <Lock size={20} className="text-white/50" />
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full ml-2 bg-transparent outline-none text-white placeholder-white/40"
                required
              />
              {showPassword ? (
                <EyeOff
                  size={20}
                  className="absolute right-3 top-2.5 text-white/50 cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <Eye
                  size={20}
                  className="absolute right-3 top-2.5 text-white/50 cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
          </div>

          {/* Tombol Register */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-3 bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold rounded-xl shadow-lg transition-all"
          >
            Register
          </motion.button>
        </form>

        <p className="text-center text-sm text-white/60 mt-6">
          Sudah punya akun?{" "}
          <Link
            to="/login"
            className="text-blue-300 font-semibold hover:underline"
          >
            Login Sekarang
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
