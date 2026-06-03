import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  login: async (username: string, password: string) => {
    const res = await api.post("/auth/login/", { username, password });
    return res.data as { access: string; refresh: string };
  },

  register: async (data: Record<string, string>) => {
    const res = await api.post("/auth/register/", data);
    return res.data as { access: string; refresh: string; user: any };
  },

  me: async (token?: string) => {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await api.get("/auth/me/", { headers });
    return res.data;
  },

  logout: async (refreshToken: string) => {
    await api.post("/auth/logout/", { refresh: refreshToken });
  },

  refresh: async (refreshToken: string) => {
    const res = await api.post("/auth/token/refresh/", { refresh: refreshToken });
    return res.data as { access: string };
  },
};

export default api;
