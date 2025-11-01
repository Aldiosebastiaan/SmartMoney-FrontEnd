import React from "react";
import { NavLink } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCardIcon from "@mui/icons-material/AddCard";
import HistoryIcon from "@mui/icons-material/History";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";

const Sidebar = ({ onLogout, isOpen, onClose }) => {
  const menu = [
    { name: "Home", path: "/home", icon: <HomeIcon /> },
    { name: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
    { name: "Transaksi", path: "/transaksi", icon: <AddCardIcon /> },
    { name: "Laporan", path: "/laporan", icon: <HistoryIcon /> },
    { name: "Profil", path: "/profil", icon: <AccountCircleIcon /> },
  ];

  return (
    <>
      {/* Overlay saat sidebar terbuka di mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        ></div>
      )}

      {/* Sidebar utama */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-linear-to-b from-primary to-blue-800 text-softWhite flex flex-col justify-between p-6 shadow-xl z-50 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div>
          {/* Header sidebar di mobile */}
          <div className="flex justify-between items-center mb-8 md:hidden">
            <h1 className="text-2xl font-bold text-softWhite tracking-wide">
              SmartMoney
            </h1>
            <button onClick={onClose} className="text-softWhite">
              <CloseIcon />
            </button>
          </div>

          {/* Header di desktop */}
          <h1 className="hidden md:block text-2xl font-bold mb-10 tracking-wide text-accent">
            SmartMoney
          </h1>

          {/* Menu navigasi */}
          <nav className="flex flex-col gap-2 w-full">
            {menu.map((item, i) => (
              <NavLink
                key={i}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-linear-to-r from-blue-600 to-blue-400 text-white shadow-lg border-l-4 border-cyan-300 scale-[1.02]"
                      : "hover:bg-blue-700/50 hover:text-white/90 text-softWhite/80"
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Tombol Logout */}
        <button
          onClick={onLogout}
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/30 text-softWhite/80 hover:text-white transition-all duration-200 font-medium"
        >
          <LogoutIcon /> Logout
        </button>
      </div>
    </>
  );
};

export default Sidebar;
