import React, { useState } from "react";
import { motion } from "framer-motion";

export default function TransactionForm() {
  const [form, setForm] = useState({
    nama: "",
    kategori: "",
    nominal: "",
    tanggal: "",
    catatan: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nama || !form.kategori || !form.nominal || !form.tanggal) {
      alert("Harap isi semua field wajib terlebih dahulu!");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      nama: form.nama,
      kategori: form.kategori,
      nominal: parseFloat(form.nominal),
      tanggal: form.tanggal,
      catatan: form.catatan,
    };

    // Ambil data lama dari localStorage
    const existingData = JSON.parse(localStorage.getItem("transactions")) || [];

    // Tambahkan data baru
    const updatedData = [...existingData, newTransaction];

    // Simpan lagi ke localStorage
    localStorage.setItem("transactions", JSON.stringify(updatedData));

    alert("✅ Transaksi berhasil disimpan!");
    setForm({
      nama: "",
      kategori: "",
      nominal: "",
      tanggal: "",
      catatan: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center px-2">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-5xl bg-gray-800/70 backdrop-blur-lg p-10 rounded-2xl border border-white/10 shadow-xl"
      >
        <h1 className="text-4xl font-bold mb-10 text-center text-blue-400">
          Tambah Transaksi
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-8">
          {/* Nama Transaksi */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-sm font-medium mb-1">
              Nama Transaksi
            </label>
            <input
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Contoh: Belanja Bulanan"
              className="w-full px-4 py-2 rounded-lg bg-gray-700/50 text-white placeholder-gray-400 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Kategori */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-sm font-medium mb-1">Kategori</label>
            <select
              name="kategori"
              value={form.kategori}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-gray-700/50 text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Pilih Kategori</option>
              <option value="Pemasukan">Pemasukan</option>
              <option value="Pengeluaran">Pengeluaran</option>
              <option value="Tabungan">Tabungan</option>
            </select>
          </div>

          {/* Nominal */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-sm font-medium mb-1">
              Nominal (Rp)
            </label>
            <input
              type="number"
              name="nominal"
              value={form.nominal}
              onChange={handleChange}
              placeholder="Contoh: 500000"
              className="w-full px-4 py-2 rounded-lg bg-gray-700/50 text-white placeholder-gray-400 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Tanggal Transaksi */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-sm font-medium mb-1">
              Tanggal Transaksi
            </label>
            <input
              type="date"
              name="tanggal"
              value={form.tanggal}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-gray-700/50 text-white 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Catatan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium mb-1">Catatan</label>
            <textarea
              name="catatan"
              value={form.catatan}
              onChange={handleChange}
              placeholder="Tuliskan catatan tambahan..."
              className="w-full px-4 py-2 rounded-lg bg-gray-700/50 text-white placeholder-gray-400 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 h-28 resize-none"
            ></textarea>
          </div>

          {/* Tombol Simpan */}
          <div className="col-span-2 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 
                         px-8 py-3 rounded-lg font-semibold text-white transition-all shadow-lg"
            >
              Simpan Transaksi
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
