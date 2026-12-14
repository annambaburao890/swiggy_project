
import axios from "axios";

const API_BASE_URL = "https://swiggy-project-xr41.onrender.com";

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(git add .
git commit -m "Connect frontend to deployed backend"
git push origin main"token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const imageUrl = (path) =>
  path ? `${API_BASE_URL}${path}` : "";

export default api;
