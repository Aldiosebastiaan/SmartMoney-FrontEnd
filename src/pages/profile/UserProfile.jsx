import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Camera, Edit3, Save, Phone, MapPin, Trash2 } from "lucide-react";
import axios from "axios";

export default function UserProfile() {
  const [profile, setProfile] = useState({
    nama: "",
    email: "",
    password: "",
    no_telp: "",
    alamat: "",
    foto: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  // 🔹 Ambil data profil dari backend
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

   axios
  .get("http://localhost:5000/api/auth/profile", {
    headers: { Authorization: `Bearer ${token}` },
  })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error("Gagal ambil profil:", err));
      
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setProfile((p) => ({ ...p, foto: reader.result }));
    reader.readAsDataURL(file);
  };

  // 🔹 Simpan ke backend
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      await axios.put(
  "http://localhost:5000/api/auth/profile",
  {
    nama: profile.nama,
    no_telp: profile.no_telp,
    alamat: profile.alamat,
  },
  { headers: { Authorization: `Bearer ${token}` } }
);

      alert("Profil berhasil disimpan ✅");
      setIsEditing(false);
    } catch (err) {
      console.error("Gagal simpan profil:", err);
      alert("Gagal menyimpan profil");
    }
  };

  const handleCancel = () => setIsEditing(false);

  return (
    <motion.div
      className="min-h-screen bg-gray-900 text-white p-10 font-poppins"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <motion.div
        className="bg-gray-800 rounded-2xl shadow-lg border border-gray-700 p-10 max-w-3xl mx-auto"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-400">
          Profil Pengguna
        </h1>

        {/* Foto Profil */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <img
              src={
                profile.foto ||
                "https://cdn-icons-png.flaticon.com/512/847/847969.png"
              }
              alt="Profile"
              className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-lg"
            />

            {isEditing && (
              <>
                <label
                  htmlFor="foto"
                  className="absolute bottom-2 right-2 bg-blue-600 hover:bg-blue-700 p-2 rounded-full cursor-pointer transition"
                >
                  <Camera size={18} />
                </label>
                <input
                  id="foto"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </>
            )}
          </div>

          <h2 className="mt-4 text-2xl font-semibold">
            {profile.nama || "User Tanpa Nama"}
          </h2>
          <p className="text-gray-400">{profile.email || "Belum ada email"}</p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Nama */}
          <div>
            <label className="block mb-2 text-gray-400">Nama Lengkap</label>
            <div className="flex items-center bg-gray-700 rounded-lg px-4 py-3">
              <User className="text-gray-400 mr-3" size={18} />
              <input
                name="nama"
                value={profile.nama}
                onChange={handleChange}
                disabled={!isEditing}
                className={`bg-transparent w-full outline-none text-white ${
                  !isEditing && "opacity-70 cursor-not-allowed"
                }`}
              />
            </div>
          </div>

          {/* Nomor Telepon */}
          <div>
            <label className="block mb-2 text-gray-400">Nomor Telepon</label>
            <div className="flex items-center bg-gray-700 rounded-lg px-4 py-3">
              <Phone className="text-gray-400 mr-3" size={18} />
              <input
                name="no_telp"
                value={profile.no_telp || ""}
                onChange={handleChange}
                disabled={!isEditing}
                className={`bg-transparent w-full outline-none text-white ${
                  !isEditing && "opacity-70 cursor-not-allowed"
                }`}
              />
            </div>
          </div>

          {/* Alamat */}
          <div>
            <label className="block mb-2 text-gray-400">Alamat</label>
            <div className="flex items-center bg-gray-700 rounded-lg px-4 py-3">
              <MapPin className="text-gray-400 mr-3" size={18} />
              <input
                name="alamat"
                value={profile.alamat || ""}
                onChange={handleChange}
                disabled={!isEditing}
                className={`bg-transparent w-full outline-none text-white ${
                  !isEditing && "opacity-70 cursor-not-allowed"
                }`}
              />
            </div>
          </div>

          {/* Tombol Aksi */}
          <div className="pt-6 flex flex-col md:flex-row justify-center items-center gap-4">
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.03 }}
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-xl font-semibold transition"
              >
                <Edit3 size={18} /> Edit Profil
              </motion.button>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  onClick={handleSave}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition"
                >
                  <Save size={18} /> Simpan Perubahan
                </motion.button>

                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-xl font-semibold transition"
                >
                  Batal
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
