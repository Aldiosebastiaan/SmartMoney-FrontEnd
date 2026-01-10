import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) return;

        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // ✅ Ambil langsung data user
        setUser(res.data);
      } catch (err) {
        console.error("Gagal memuat profil:", err);
        toast.error("Gagal memuat profil pengguna");
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-gray-900 via-gray-800 to-gray-900 text-white font-poppins overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl"></div>

      {/* Motion Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
          Selamat Datang{user ? `, ${user.nama}` : ""} 👋
        </h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto mb-10">
          Kelola keuanganmu dengan mudah, pantau pengeluaran, dan capai tujuan
          finansialmu bersama <span className="text-blue-400 font-semibold">SmartMoney</span> 💸
        </p>
      </motion.div>

      {/* Decorative floating element */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute bottom-10 text-gray-500 text-sm"
      >
        © {new Date().getFullYear()} SmartMoney — Semua Hak Dilindungi
      </motion.div>
    </div>
  );
}
