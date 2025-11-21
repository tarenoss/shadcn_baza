import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Добавляем токен к каждому запросу
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Обработка ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

// Типы для API
export interface User {
  id: number;
  username: string;
  email: string;
  is_active: boolean;
  created_at: string;
}

export interface Wishlist {
  id: number;
  title: string;
  description: string | null;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export interface WishlistItem {
  id: number;
  wishlist_id: number;
  name: string;
  description: string | null;
  url: string | null;
  price: number | null;
  created_at: string;
}

// API методы для аутентификации
export const authApi = {
  login: async (username: string, password: string) => {
    const params = new URLSearchParams();
    params.append("username", username);
    params.append("password", password);
    const response = await api.post("/auth/login", params, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });
    if (response.data.access_token) {
      localStorage.setItem("token", response.data.access_token);
    }
    return response.data;
  },
  logout: async () => {
    localStorage.removeItem("token");
    await api.post("/auth/logout");
  },
  me: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};

// API методы для пользователей
export const usersApi = {
  getAll: async () => {
    const response = await api.get("/users");
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },
  create: async (data: Omit<User, "id" | "created_at">) => {
    const response = await api.post("/users", data);
    return response.data;
  },
  update: async (id: number, data: Partial<User>) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
  getWishlists: async (id: number) => {
    const response = await api.get(`/users/${id}/wishlists`);
    return response.data;
  },
};

// API методы для вишлистов
export const wishlistsApi = {
  getAll: async (userId?: number) => {
    const params = userId ? { user_id: userId } : {};
    const response = await api.get("/wishlists", { params });
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/wishlists/${id}`);
    return response.data;
  },
  create: async (data: Omit<Wishlist, "id" | "created_at" | "updated_at">) => {
    const response = await api.post("/wishlists", data);
    return response.data;
  },
  update: async (id: number, data: Partial<Wishlist>) => {
    const response = await api.put(`/wishlists/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/wishlists/${id}`);
    return response.data;
  },
};

