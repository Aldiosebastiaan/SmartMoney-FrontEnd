import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../../api/axios.js";
import toast from "react-hot-toast";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { Wallet, ArrowUpCircle, ArrowDownCircle } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  hover: { scale: 1.03, transition: { duration: 0.2 } },
};

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ pemasukan: 0, pengeluaran: 0, saldo: 0 });
  const [chartType, setChartType] = useState("bar");
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [filterWaktu, setFilterWaktu] = useState("Semua");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [user, setUser] = useState(null);

  // 🔹 Ambil profil user login
// 🔹 Ambil profil user login
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // 1. Gunakan 'api' (axios instance) yang sudah kita buat, bukan 'axios' biasa
        // 2. Anda tidak perlu lagi menulis header Authorization manual karena sudah ada di interceptor api.js
        const res = await api.get("/auth/profile");

        setUser(res.data);
      } catch (err) {
        console.error("Gagal ambil profil:", err);
        // Jangan tampilkan toast error jika memang belum login (unauthorized)
        if (err.response?.status !== 401) {
          toast.error("Gagal memuat profil pengguna");
        }
      }
    };

    fetchProfile();
  }, []);

  // 🔹 Ambil transaksi user dari backend
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) return;

        const res = await api.get("/api/transaksi")

        const transaksi = Array.isArray(res.data?.data)
  ? res.data.data
  : [];

setTransactions(transaksi);

const totalPemasukan = transaksi
  .filter((t) => t.kategori === "Pemasukan")
  .reduce((sum, t) => sum + parseFloat(t.nominal), 0);

const totalPengeluaran = transaksi
  .filter((t) => t.kategori === "Pengeluaran")
  .reduce((sum, t) => sum + parseFloat(t.nominal), 0);

setSummary({
  pemasukan: totalPemasukan,
  pengeluaran: totalPengeluaran,
  saldo: totalPemasukan - totalPengeluaran,
});
      } catch (err) {
        console.error("Gagal ambil transaksi:", err);
        toast.error("Gagal memuat data transaksi");
      }
    };

    fetchTransactions();
  }, []);

  // 🔹 Chart data bulanan
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const bulan = i + 1;
    const pemasukanBulan = transactions
      .filter(
        (t) =>
          t.kategori === "Pemasukan" &&
          new Date(t.tanggal).getMonth() + 1 === bulan
      )
      .reduce((sum, t) => sum + parseFloat(t.nominal), 0);

    const pengeluaranBulan = transactions
      .filter(
        (t) =>
          t.kategori === "Pengeluaran" &&
          new Date(t.tanggal).getMonth() + 1 === bulan
      )
      .reduce((sum, t) => sum + parseFloat(t.nominal), 0);

    return {
      name: new Date(0, i).toLocaleString("id-ID", { month: "short" }),
      Pemasukan: pemasukanBulan,
      Pengeluaran: pengeluaranBulan,
    };
  });

  // 🔹 Filter transaksi
  const filteredTransactions = transactions.filter((t) => {
    const tanggal = new Date(t.tanggal);
    const now = new Date();

    const kategoriMatch =
      filterKategori === "Semua" || t.kategori === filterKategori;

    let waktuMatch = true;
    if (filterWaktu === "Mingguan") {
      const weekStart = new Date();
      weekStart.setDate(now.getDate() - 7);
      waktuMatch = tanggal >= weekStart && tanggal <= now;
    } else if (filterWaktu === "Bulanan") {
      waktuMatch =
        tanggal.getMonth() === now.getMonth() &&
        tanggal.getFullYear() === now.getFullYear();
    } else if (filterWaktu === "Kustom" && startDate && endDate) {
      waktuMatch =
        tanggal >= new Date(startDate) && tanggal <= new Date(endDate);
    }

    return kategoriMatch && waktuMatch;
  });

  return (
    <motion.div
      className="flex min-h-screen bg-gray-900 font-poppins text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="flex-1 p-8 space-y-8">
        {/* Greeting */}
        <motion.div variants={itemVariants}>
          <h3 className="text-3xl font-semibold mb-1">
            Halo, {user ? user.nama : "Pengguna"} 👋
          </h3>
          <p className="text-gray-400">Ringkasan keuangan kamu</p>
        </motion.div>

        {/* Summary Section */}
        <motion.div
          variants={containerVariants}
          className="flex flex-col lg:flex-row gap-6"
        >
          {/* Total Saldo */}
          <motion.div
            variants={cardVariants}
            whileHover="hover"
            className="flex-1 bg-linear-to-br from-blue-600 to-blue-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between"
          >
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="w-7 h-7 text-white/90" />
              <h4 className="font-semibold text-lg text-white/90">Total Saldo</h4>
            </div>
            <h2 className="text-5xl font-bold text-white mb-2">
              Rp {summary.saldo.toLocaleString("id-ID")}
            </h2>
            <p className="text-sm text-white/70">Saldo kamu saat ini</p>
          </motion.div>

          {/* Pemasukan & Pengeluaran */}
          <motion.div
            variants={containerVariants}
            className="flex flex-col justify-between gap-6 lg:w-1/3"
          >
            {/* Pemasukan */}
            <motion.div
              variants={cardVariants}
              whileHover="hover"
              className="bg-linear-to-br from-green-500 to-emerald-700 p-5 rounded-2xl shadow-lg flex items-center justify-between"
            >
              <div>
                <h4 className="font-semibold text-white/90">Pemasukan</h4>
                <p className="text-2xl font-bold text-white">
                  Rp {summary.pemasukan.toLocaleString("id-ID")}
                </p>
              </div>
              <ArrowDownCircle className="w-7 h-7 text-white/90" />
            </motion.div>

            {/* Pengeluaran */}
            <motion.div
              variants={cardVariants}
              whileHover="hover"
              className="bg-linear-to-br from-red-500 to-rose-700 p-5 rounded-2xl shadow-lg flex items-center justify-between"
            >
              <div>
                <h4 className="font-semibold text-white/90">Pengeluaran</h4>
                <p className="text-2xl font-bold text-white">
                  Rp {summary.pengeluaran.toLocaleString("id-ID")}
                </p>
              </div>
              <ArrowUpCircle className="w-7 h-7 text-white/90" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Grafik Bulanan */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700"
        >
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold text-blue-400">
              Grafik Keuangan Bulanan
            </h4>
            <div className="flex gap-2">
              {["bar", "line"].map((type) => (
                <motion.button
                  key={type}
                  onClick={() => setChartType(type)}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    chartType === type
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {type.toUpperCase()}
                </motion.button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            {chartType === "bar" ? (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    color: "#fff",
                  }}
                  formatter={(value) => `Rp ${Number(value).toLocaleString("id-ID")}`}
                />
                <Legend />
                <Bar dataKey="Pemasukan" fill="#22c55e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    color: "#fff",
                  }}
                  formatter={(value) => `Rp ${Number(value).toLocaleString("id-ID")}`}
                />
                <Legend />
                <Line type="monotone" dataKey="Pemasukan" stroke="#22c55e" strokeWidth={3} />
                <Line type="monotone" dataKey="Pengeluaran" stroke="#ef4444" strokeWidth={3} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </motion.div>

        {/* Transaksi Terbaru */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <h4 className="text-lg font-semibold text-blue-400">Transaksi Terbaru</h4>

            <div className="flex flex-wrap gap-3 text-sm">
              <select
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
                className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Pemasukan">Pemasukan</option>
                <option value="Pengeluaran">Pengeluaran</option>
              </select>

              <select
                value={filterWaktu}
                onChange={(e) => setFilterWaktu(e.target.value)}
                className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="Semua">Semua Waktu</option>
                <option value="Mingguan">Minggu Ini</option>
                <option value="Bulanan">Bulan Ini</option>
                <option value="Kustom">Rentang Tanggal</option>
              </select>

              {filterWaktu === "Kustom" && (
                <motion.div
                  className="flex gap-2 items-center"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <input
                    type="date"
                    onChange={(e) => setStartDate(e.target.value)}
                    className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-400">s.d</span>
                  <input
                    type="date"
                    onChange={(e) => setEndDate(e.target.value)}
                    className="bg-gray-700 text-white px-3 py-2 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-500"
                  />
                </motion.div>
              )}
            </div>
          </div>

          {filteredTransactions.length === 0 ? (
            <p className="text-gray-500 text-center py-6">
              Tidak ada transaksi yang sesuai filter.
            </p>
          ) : (
            <motion.div
              key={JSON.stringify(filteredTransactions)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-3"
            >
              {filteredTransactions
                .slice(-5)
                .reverse()
                .map((t) => (
                  <motion.div
                    key={t.id}
                    variants={cardVariants}
                    whileHover="hover"
                    className="flex justify-between items-center bg-gray-700/50 p-3 rounded-lg border border-gray-600"
                  >
                    <div>
                      <p className="font-semibold text-white">{t.nama}</p>
                      <p className="text-sm text-gray-400">
                        {t.kategori} • {t.tanggal}
                      </p>
                    </div>
                    <p
                      className={`font-bold ${
                        t.kategori === "Pemasukan"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {t.kategori === "Pemasukan" ? "+" : "-"} Rp{" "}
                      {parseFloat(t.nominal).toLocaleString("id-ID")}
                    </p>
                  </motion.div>
                ))}
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
