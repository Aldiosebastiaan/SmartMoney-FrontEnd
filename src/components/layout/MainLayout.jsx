import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Home from "../../pages/home/Home.jsx";
import Dashboard from "../../pages/dashboard/Dashboard.jsx";
import TransactionForm from "../../pages/transactions/TransactionForm.jsx";
import Reports from "../../pages/reports/Reports.jsx";
import UserProfile from "../../pages/profile/UserProfile.jsx";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function MainLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user"); 
    navigate("/login", { replace: true }); 
  };

  const handleToggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const handleCloseSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-gray-900 text-white relative overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
      />

      {/* Tombol hamburger — hanya muncul di mobile */}
      <button
        onClick={handleToggleSidebar}
        className="md:hidden fixed top-4 right-4 z-1000 backdrop-blur-md bg-white/10 border border-white/20 p-3 rounded-full shadow-lg transition-all duration-300 hover:bg-white/20 active:scale-95"
      >
        {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* Konten utama */}
      <main
  className={`flex-1 p-4 md:p-8 overflow-y-auto transition-all duration-300
    ${sidebarOpen ? "blur-sm md:blur-0" : ""}
    md:ml-64`}
>

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transaksi" element={<TransactionForm />} />
          <Route path="/laporan" element={<Reports />} />
          <Route path="/profil" element={<UserProfile />} />
        </Routes>
      </main>
    </div>
  );
}
