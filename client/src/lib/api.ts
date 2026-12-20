import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({ baseURL: BASE });

export function setToken(t: string | null) {
  if (t) api.defaults.headers.common["Authorization"] = `Bearer ${t}`;
  else delete api.defaults.headers.common["Authorization"];
}

// Load token from localStorage
const t = localStorage.getItem("topaz_admin_token");
if (t) setToken(t);

// Clear the admin session when the server says the token is no longer valid.
api.interceptors.response.use(
  (r) => r,
  (error) => {
    const url = String(error?.config?.url || "");
    if (error?.response?.status === 401 && !url.includes("/auth/login")) {
      localStorage.removeItem("topaz_admin_token");
      setToken(null);
      if (window.location.pathname.startsWith("/admin") && window.location.pathname !== "/admin/login") {
        window.location.assign("/admin/login");
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (email: string, password: string) => api.post("/auth/login", { email, password }),
  me: () => api.get("/auth/me").then((r) => r.data),
  logout: () => api.post("/auth/logout"),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.post("/auth/change-password", { currentPassword, newPassword }),
};

export const servicesApi = {
  list: (params?: any) => api.get("/services", { params }).then((r) => r.data),
  get: (slug: string) => api.get(`/services/${slug}`).then((r) => r.data),
};

export const cyberApi = {
  list: (params?: any) => api.get("/cyber", { params }).then((r) => r.data),
  get: (slug: string) => api.get(`/cyber/${slug}`).then((r) => r.data),
  importEcitizen: (url?: string) => api.post("/cyber/import-ecitizen", { url }).then((r) => r.data),
};

export const productsApi = {
  list: (params?: any) => api.get("/products", { params }).then((r) => r.data),
  get: (slug: string) => api.get(`/products/${slug}`).then((r) => r.data),
  bulk: (items: any[]) => api.post("/products/bulk", { items }).then((r) => r.data),
  scrapeListing: (url: string, limit?: number) => api.post("/products/scrape-listing", { url, limit }).then((r) => r.data),
};

export const categoriesApi = {
  list: () => api.get("/categories").then((r) => r.data),
};

export const hostingApi = {
  list: () => api.get("/hosting").then((r) => r.data),
  order: (data: any) => api.post("/hosting/orders", data).then((r) => r.data),
};

export const domainsApi = {
  list: () => api.get("/domains").then((r) => r.data),
  check: (name: string, tld: string) => api.get("/domains/check", { params: { name, tld } }).then((r) => r.data),
  order: (data: any) => api.post("/domains/orders", data).then((r) => r.data),
};

export const contactApi = {
  send: (data: any) => api.post("/contact", data).then((r) => r.data),
};

export const ordersApi = {
  create: (data: any) => api.post("/orders", data).then((r) => r.data),
  track: (ref: string) => api.get(`/orders/track/${encodeURIComponent(ref)}`).then((r) => r.data),
};

export const applicationsApi = {
  create: (data: any) => api.post("/applications", data).then((r) => r.data),
  createForm: (data: FormData) => api.post("/applications", data).then((r) => r.data),
  track: (ref: string) => api.get(`/applications/${encodeURIComponent(ref)}`).then((r) => r.data),
};

export const mpesaApi = {
  stkpush: (data: { order_ref: string; phone: string }) => api.post("/mpesa/stkpush", data).then((r) => r.data),
  status: (ref: string) => api.get(`/mpesa/status/${encodeURIComponent(ref)}`).then((r) => r.data),
};

export const seoApi = {
  get: (path: string) => api.get("/seo", { params: { path } }).then((r) => r.data),
};

export const settingsApi = {
  all: () => api.get("/settings").then((r) => r.data),
};

export const blogApi = {
  list: (params?: any) => api.get("/blogs", { params }).then((r) => r.data),
  get: (slug: string) => api.get(`/blogs/slug/${slug}`).then((r) => r.data),
  create: (data: any) => api.post("/blogs", data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/blogs/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/blogs/${id}`).then((r) => r.data),
  scrape: (url: string) => api.post("/blogs/scrape", { url }).then((r) => r.data),
  importRss: (url: string) => api.post("/blogs/import-rss", { url }).then((r) => r.data),
};
