import React, { useEffect, useState } from "react";
import api from "../../api/axios.js";
import toast from "react-hot-toast";

export default function TransactionForm() {
  const [form, setForm] = useState({ nama: "", kategori: "", nominal: "", tanggal: "" });
  const [transaksi, setTransaksi] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit, setLimit] = useState(5); // Ubah limit menjadi state

  const fetchTransaksi = async (pageNumber = 1, currentLimit = limit) => {
    try {
      // Gunakan currentLimit yang dipilih
      const res = await api.get(`/transaksi?page=${pageNumber}&limit=${currentLimit}`);
      setTransaksi(res.data.data);
      setTotalPages(res.data.pagination.totalPages);
    } catch (err) {
      console.error("Gagal memuat data:", err);
    }
  };

  // Fetch ulang jika page atau limit berubah
  useEffect(() => {
    fetchTransaksi(page, limit);
  }, [page, limit]);

  const handleLimitChange = (e) => {
    setLimit(Number(e.target.value));
    setPage(1); // Reset ke halaman 1 jika limit berubah
  };

  const handleChange = (e) => {
  const { name, value } = e.target;
  setForm((prev) => ({
    ...prev,
    [name]: value,
  }));
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nama || !form.kategori || !form.nominal || !form.tanggal) {
      toast.error("Semua field wajib diisi");
      return;
    }

    try {
      await api.post("/transaksi", {
        ...form,
        nominal: Number(form.nominal),
      });

      toast.success("Transaksi berhasil ditambahkan");
      setForm({ nama: "", kategori: "", nominal: "", tanggal: "" });
      fetchTransaksi(1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Gagal menambahkan transaksi");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus transaksi ini?")) return;

    try {
      await api.delete(`/transaksi/${id}`);
      toast.success("Transaksi dihapus");
      fetchTransaksi(page);
    } catch (err) {
      toast.error("Gagal menghapus transaksi");
    }
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Tambah Transaksi</h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6"
      >
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={handleChange}
          placeholder="Nama transaksi"
          className="p-2 rounded bg-gray-800 border border-gray-700"
        />
        <select
          name="kategori"
          value={form.kategori}
          onChange={handleChange}
          className="p-2 rounded bg-gray-800 border border-gray-700"
        >
          <option value="">Pilih kategori</option>
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
        <input
          type="number"
          name="nominal"
          value={form.nominal}
          onChange={handleChange}
          placeholder="Nominal"
          className="p-2 rounded bg-gray-800 border border-gray-700"
        />
        <input
          type="date"
          name="tanggal"
          value={form.tanggal}
          onChange={handleChange}
          className="p-2 rounded bg-gray-800 border border-gray-700"
        />
        <button className="col-span-4 bg-blue-600 py-2 rounded">
          Simpan Transaksi
        </button>
      </form>

      <div className="bg-gray-800 p-4 rounded-t-xl border-x border-t border-gray-700 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Tampilkan</span>
          <select 
            value={limit} 
            onChange={handleChange}
            className="bg-gray-900 border border-gray-700 rounded p-1 text-sm outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
          <span className="text-sm text-gray-400">entries</span>
        </div>
      </div>

      {/* TABLE */}
      <table className="w-full border border-gray-700 text-sm">
        <thead className="bg-gray-800">
          <tr>
            <th className="p-2">No</th>
            <th className="p-2">Nama</th>
            <th className="p-2">Kategori</th>
            <th className="p-2">Nominal</th>
            <th className="p-2">Tanggal</th>
            <th className="p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {transaksi.map((t, i) => (
            <tr key={t.id} className="border-t border-gray-700">
              <td className="p-2">{(page - 1) * limit + i + 1}</td>
              <td className="p-2">{t.nama}</td>
              <td className="p-2">{t.kategori}</td>
              <td className="p-2">Rp {Number(t.nominal).toLocaleString("id-ID")}</td>
              <td className="p-2">{new Date(t.tanggal).toLocaleDateString("id-ID")}</td>
              <td className="p-2">
                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-red-400"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

{/* PAGINATION */}
      <div className="flex justify-center gap-4 mt-4 items-center">
        <button
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)} // Gunakan functional update
          className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-40"
        >
          Prev
        </button>

        <span className="font-semibold">
          Halaman {page} dari {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((prev) => prev + 1)} // Gunakan functional update
          className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-40"
        >
          Next
        </button>
      </div>

    </div>
  );
}
