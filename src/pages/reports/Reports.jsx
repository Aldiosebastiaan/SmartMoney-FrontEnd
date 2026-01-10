import React, { useEffect, useState } from "react";
import api from "../../api/axios.js";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [chartType, setChartType] = useState("bar");
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // ======== STATE SORTING & PAGINATION ======== //
  const [sortOption, setSortOption] = useState("tanggal-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const token = localStorage.getItem("accessToken");
  const userNama = localStorage.getItem("userNama") || "User";

  // ======== FETCH DATA (Ambil semua untuk akurasi laporan) ======== //
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await api.get("/transaksi?limit=1000");
        const data = res.data?.data || res.data;
        setTransactions(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Gagal memuat data transaksi:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  // Reset ke hal 1 jika filter/search berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryFilter, startDate, endDate, searchQuery]);

  // ======== LOGIKA FILTERING (Termasuk Search) ======== //
  const filteredData = transactions.filter((t) => {
    const matchSearch = t.nama.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = categoryFilter === "Semua" || t.kategori === categoryFilter;
    const matchStart = startDate ? new Date(t.tanggal) >= new Date(startDate) : true;
    const matchEnd = endDate ? new Date(t.tanggal) <= new Date(endDate) : true;
    return matchSearch && matchCategory && matchStart && matchEnd;
  });

  // ======== LOGIKA SORTING ======== //
  const sortedData = [...filteredData].sort((a, b) => {
    switch (sortOption) {
      case "tanggal-desc": return new Date(b.tanggal) - new Date(a.tanggal);
      case "tanggal-asc": return new Date(a.tanggal) - new Date(b.tanggal);
      case "nominal-desc": return b.nominal - a.nominal;
      case "nominal-asc": return a.nominal - b.nominal;
      case "nama-asc": return a.nama.localeCompare(b.nama);
      case "nama-desc": return b.nama.localeCompare(a.nama);
      default: return 0;
    }
  });

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const currentTableData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // ======== EXPORT FUNCTIONS ======== //
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Laporan Keuangan");
    XLSX.writeFile(wb, "Laporan_Keuangan.xlsx");
  };

  const exportToPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    doc.setFont("helvetica", "bold");
    doc.text("LAPORAN KEUANGAN", 105, 15, { align: "center" });
    const tableRows = filteredData.map((t, i) => [
      i + 1, t.nama, t.kategori, new Date(t.tanggal).toLocaleDateString("id-ID"), `Rp ${Number(t.nominal).toLocaleString("id-ID")}`
    ]);
    autoTable(doc, {
      head: [["No", "Nama", "Kategori", "Tanggal", "Nominal"]],
      body: tableRows,
      startY: 25,
      headStyles: { fillColor: [59, 130, 246] }
    });
    doc.save("Laporan_Keuangan.pdf");
  };

  // ======== CHART DATA ======== //
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const bulan = i + 1;
    const dataBulan = filteredData.filter(t => new Date(t.tanggal).getMonth() + 1 === bulan);
    return {
      name: new Date(0, i).toLocaleString("id-ID", { month: "short" }),
      Pemasukan: dataBulan.filter(t => t.kategori === "Pemasukan").reduce((s, t) => s + Number(t.nominal), 0),
      Pengeluaran: dataBulan.filter(t => t.kategori === "Pengeluaran").reduce((s, t) => s + Number(t.nominal), 0),
    };
  });

  if (loading) return <div className="text-center text-gray-400 py-10">Memuat data...</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-5 sm:p-10 font-poppins">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        
        {/* HEADER & EXPORT BUTTONS */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-blue-400">Laporan Keuangan</h1>
          <div className="flex gap-3">
            <button onClick={exportToPDF} className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-xl text-sm font-bold transition shadow-lg">Export PDF</button>
            <button onClick={exportToExcel} className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-xl text-sm font-bold transition shadow-lg">Export Excel</button>
          </div>
        </div>

        {/* --- FILTER & SEARCH BAR --- */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 shadow-xl">
          <div>
            <label className="text-xs text-gray-400 uppercase font-bold">Cari Transaksi</label>
            <input 
              type="text" 
              placeholder="Ketik nama..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase font-bold">Kategori</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500">
              <option>Semua</option>
              <option>Pemasukan</option>
              <option>Pengeluaran</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase font-bold">Urutkan</label>
            <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-3 outline-none text-blue-300">
              <option value="tanggal-desc">Terbaru</option>
              <option value="tanggal-asc">Terlama</option>
              <option value="nominal-desc">Nominal Tertinggi</option>
              <option value="nominal-asc">Nominal Terendah</option>
              <option value="nama-asc">Nama A-Z</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase font-bold">Tampilan Grafik</label>
            <select value={chartType} onChange={(e) => setChartType(e.target.value)} className="w-full mt-2 bg-gray-900 border border-gray-700 rounded-xl p-3 outline-none">
              <option value="bar">Bar Chart</option>
              <option value="line">Line Chart</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase font-bold">Periode Tanggal</label>
            <div className="flex gap-2 mt-2">
               <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-1/2 bg-gray-900 border border-gray-700 rounded-xl p-2 text-xs outline-none focus:ring-1 focus:ring-blue-500" />
               <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-1/2 bg-gray-900 border border-gray-700 rounded-xl p-2 text-xs outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* --- VISUALISASI KEUANGAN --- */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 mb-10 shadow-xl">
          <h2 className="text-xl font-semibold mb-6 text-blue-400">Visualisasi Keuangan</h2>
          <div className="w-full h-[300px] sm:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === "bar" ? (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#999" />
                  <YAxis stroke="#999" tickFormatter={(v) => `Rp${v.toLocaleString("id-ID")}`} width={100} />
                  <Tooltip contentStyle={{backgroundColor: '#111', border: 'none', borderRadius: '10px'}} />
                  <Legend iconType="circle" />
                  <Bar dataKey="Pemasukan" fill="#22c55e" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={chartData}>
                   <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                   <XAxis dataKey="name" stroke="#999" />
                   <YAxis stroke="#999" tickFormatter={(v) => `Rp${v.toLocaleString("id-ID")}`} width={100} />
                   <Tooltip contentStyle={{backgroundColor: '#111', border: 'none', borderRadius: '10px'}} />
                   <Legend iconType="circle" />
                   <Line type="monotone" dataKey="Pemasukan" stroke="#22c55e" strokeWidth={4} dot={{r: 6}} activeDot={{r: 8}} />
                   <Line type="monotone" dataKey="Pengeluaran" stroke="#ef4444" strokeWidth={4} dot={{r: 6}} activeDot={{r: 8}} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- DETAIL TRANSAKSI (TABEL) --- */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h2 className="text-xl font-semibold mb-6 text-blue-400">Detail Transaksi</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-gray-400 border-b border-gray-700 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-4">No</th>
                  <th className="p-4">Nama</th>
                  <th className="p-4">Kategori</th>
                  <th className="p-4">Tanggal</th>
                  <th className="p-4 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700/50">
                {currentTableData.map((t, index) => (
                  <tr key={t.id} className="hover:bg-gray-700/30 transition-all duration-200">
                    <td className="p-4 text-gray-500">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td className="p-4 font-bold text-gray-200">{t.nama}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${t.kategori === 'Pemasukan' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {t.kategori}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400">{new Date(t.tanggal).toLocaleDateString("id-ID")}</td>
                    {/* FONT NOMINAL SESUAI AWAL (POPPINS/SANS) */}
                    <td className="p-4 text-right font-bold text-white-400">Rp {Number(t.nominal).toLocaleString("id-ID")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-6 mt-8">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="px-6 py-2 bg-gray-700 rounded-xl disabled:opacity-20 hover:bg-blue-600 transition font-bold text-sm">Prev</button>
              <p className="text-sm font-medium text-gray-400">Halaman <span className="text-white">{currentPage}</span> / {totalPages}</p>
              <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(p => p + 1)} className="px-6 py-2 bg-gray-700 rounded-xl disabled:opacity-20 hover:bg-blue-600 transition font-bold text-sm">Next</button>
            </div>
          )}
        </div>

      </motion.div>
    </div>
  );
}