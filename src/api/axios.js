import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
axios.get('${API_URL}/api');

// Middleware: tambahkan token otomatis kalau ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
