import React from "react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-900 font-poppins text-white">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-linear-to-b from-blue-700/90 to-blue-500/70 backdrop-blur-md shadow-xl px-6 py-8 flex flex-col justify-between rounded-r-3xl border-r border-blue-400/20">
        <div>
          <h2 className="text-2xl font-semibold mb-10 tracking-wide text-white/90">
            Smart Money
          </h2>

          <nav className="space-y-3">
            <a className="block font-medium text-white bg-blue-500/30 px-4 py-2 rounded-xl shadow-sm hover:bg-blue-500/50 transition-all cursor-pointer">
              Dashboard
            </a>
            <a className="block text-white/70 hover:text-white px-4 py-2 rounded-xl hover:bg-blue-500/30 transition-all cursor-pointer">
              Transaksi
            </a>
            <a className="block text-white/70 hover:text-white px-4 py-2 rounded-xl hover:bg-blue-500/30 transition-all cursor-pointer">
              Kategori
            </a>
            <a className="block text-white/70 hover:text-white px-4 py-2 rounded-xl hover:bg-blue-500/30 transition-all cursor-pointer">
              Laporan
            </a>
          </nav>
        </div>

        <button className="w-full text-left text-white/70 hover:text-white hover:bg-red-500/30 px-4 py-2 rounded-xl transition-all cursor-pointer">
          Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <motion.div 
        className="flex-1 p-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Greeting */}
        <h3 className="text-2xl font-semibold text-white mb-1">
          Halo, User 👋
        </h3>
        <p className="text-gray-400 mb-8">
          Ringkasan keuangan harian kamu
        </p>

        {/* Total Saldo */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 mb-10">
          <p className="text-gray-400">Total Saldo</p>
          <h1 className="text-4xl font-bold my-3 text-white">Rp 0</h1>

          <div className="flex justify-between mt-4">
            <div>
              <label className="text-sm text-gray-400">Pemasukan</label>
              <p className="text-green-400 font-semibold">Rp 0</p>
            </div>
            <div>
              <label className="text-sm text-gray-400">Pengeluaran</label>
              <p className="text-red-400 font-semibold">Rp 0</p>
            </div>
          </div>
        </div>

        {/* Riwayat */}
        <h4 className="text-lg font-semibold mb-3 text-white">Transaksi Terbaru</h4>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 text-center text-gray-500">
          Belum ada transaksi
        </div>
      </motion.div>
    </div>
  );
}
