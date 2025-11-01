import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [chartType, setChartType] = useState("bar");
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  // Filter transaksi berdasarkan kategori & tanggal
  const filteredTransactions = transactions.filter((t) => {
    const matchCategory =
      categoryFilter === "Semua" || t.kategori === categoryFilter;
    const matchStart = startDate ? new Date(t.tanggal) >= new Date(startDate) : true;
    const matchEnd = endDate ? new Date(t.tanggal) <= new Date(endDate) : true;
    return matchCategory && matchStart && matchEnd;
  });

  // Olah data bulanan
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const bulan = i + 1;
    const pemasukan = filteredTransactions
      .filter(
        (t) =>
          t.kategori === "Pemasukan" &&
          new Date(t.tanggal).getMonth() + 1 === bulan
      )
      .reduce((sum, t) => sum + parseFloat(t.nominal), 0);

    const pengeluaran = filteredTransactions
      .filter(
        (t) =>
          t.kategori === "Pengeluaran" &&
          new Date(t.tanggal).getMonth() + 1 === bulan
      )
      .reduce((sum, t) => sum + parseFloat(t.nominal), 0);

    return {
      name: new Date(0, i).toLocaleString("id-ID", { month: "short" }),
      Pemasukan: pemasukan,
      Pengeluaran: pengeluaran,
    };
  });

  const COLORS = ["#22c55e", "#ef4444"];

  // Fungsi Export Excel
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredTransactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Laporan Keuangan");
    XLSX.writeFile(wb, "Laporan_Keuangan.xlsx");
  };

  // Fungsi Export PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Laporan Keuangan", 14, 15);
    const tableColumn = ["Nama", "Kategori", "Tanggal", "Nominal"];
    const tableRows = [];

    filteredTransactions.forEach((t) => {
      const row = [
        t.nama,
        t.kategori,
        t.tanggal,
        `Rp ${Number(t.nominal).toLocaleString("id-ID")}`,
      ];
      tableRows.push(row);
    });

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 25,
      styles: { halign: "center" },
      headStyles: { fillColor: [59, 130, 246] },
    });

    doc.save("Laporan_Keuangan.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-poppins p-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-blue-400">
          Laporan Keuangan
        </h1>

        {/* Filter Section */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 mb-10 grid md:grid-cols-5 gap-4">
          <div>
            <label className="text-sm text-gray-400">Kategori</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option>Semua</option>
              <option>Pemasukan</option>
              <option>Pengeluaran</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400">Tanggal Awal</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Tanggal Akhir</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Tipe Grafik</label>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="bar">Chart Batang</option>
              <option value="line">Grafik Garis</option>
              <option value="pie">Diagram Lingkaran</option>
            </select>
          </div>

          {/* Tombol Export */}
          <div className="flex flex-col justify-end md:mt-4">
            <div className="flex gap-3">
              <button
                onClick={exportToPDF}
                className="bg-blue-500 hover:bg-blue-600 transition px-4 py-2 rounded-xl text-sm font-semibold"
              >
                Export PDF
              </button>
              <button
                onClick={exportToExcel}
                className="bg-green-500 hover:bg-green-600 transition px-4 py-2 rounded-xl text-sm font-semibold"
              >
                Export Excel
              </button>
            </div>
          </div>
        </div>

        {/* Grafik */}
        <motion.div
          className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 mb-10"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-blue-400">
            Visualisasi Keuangan
          </h2>

          {filteredTransactions.length === 0 ? (
            <p className="text-center text-gray-500 py-10">
              Tidak ada data untuk ditampilkan.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={350}>
              {chartType === "bar" && (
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
                    formatter={(value) =>
                      `Rp ${Number(value).toLocaleString("id-ID")}`
                    }
                  />
                  <Legend />
                  <Bar dataKey="Pemasukan" fill="#22c55e" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}

              {chartType === "line" && (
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
                    formatter={(value) =>
                      `Rp ${Number(value).toLocaleString("id-ID")}`
                    }
                  />
                  <Legend />
                  <Line type="monotone" dataKey="Pemasukan" stroke="#22c55e" strokeWidth={3} />
                  <Line type="monotone" dataKey="Pengeluaran" stroke="#ef4444" strokeWidth={3} />
                </LineChart>
              )}

              {chartType === "pie" && (
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      color: "#fff",
                    }}
                    formatter={(value) =>
                      `Rp ${Number(value).toLocaleString("id-ID")}`
                    }
                  />
                  <Legend />
                  <Pie
                    data={[
                      {
                        name: "Pemasukan",
                        value: chartData.reduce(
                          (sum, d) => sum + d.Pemasukan,
                          0
                        ),
                      },
                      {
                        name: "Pengeluaran",
                        value: chartData.reduce(
                          (sum, d) => sum + d.Pengeluaran,
                          0
                        ),
                      },
                    ]}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={index} fill={color} />
                    ))}
                  </Pie>
                </PieChart>
              )}
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Tabel Transaksi */}
        <motion.div
          className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xl font-semibold mb-4 text-blue-400">
            Detail Transaksi
          </h2>

          {filteredTransactions.length === 0 ? (
            <p className="text-gray-500 text-center py-6">
              Tidak ada transaksi yang sesuai filter.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-700 text-gray-300">
                    <th className="p-3 text-left">Nama</th>
                    <th className="p-3 text-left">Kategori</th>
                    <th className="p-3 text-left">Tanggal</th>
                    <th className="p-3 text-right">Nominal</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((t, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-700 hover:bg-gray-700 transition"
                    >
                      <td className="p-3">{t.nama}</td>
                      <td
                        className={`p-3 font-semibold ${
                          t.kategori === "Pemasukan"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {t.kategori}
                      </td>
                      <td className="p-3 text-gray-300">{t.tanggal}</td>
                      <td className="p-3 text-right">
                        Rp {Number(t.nominal).toLocaleString("id-ID")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
