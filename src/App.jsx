import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import MainLayout from "./components/layout/MainLayout.jsx";
import Home from "./pages/home/Home.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Reports from "./pages/reports/Reports.jsx";
import TransactionForm from "./pages/transactions/TransactionForm.jsx";
import UserProfile from "./pages/profile/UserProfile.jsx";
import { Toaster } from "react-hot-toast";
import PrivateRoute from "./components/auth/PrivateRoute.jsx"; 

export default function App() {
  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        {/* Auth routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route path="home" element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="transaksi" element={<TransactionForm />} />
          <Route path="laporan" element={<Reports />} />
          <Route path="profil" element={<UserProfile />} />
        </Route>
      </Routes>
    </>
  );
}
