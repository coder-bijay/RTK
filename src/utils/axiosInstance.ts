import axios from "axios";

const Axios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    "Content-type": "application/json",
  },
  withCredentials: true,
});

// REQUEST INTERCEPTOR
Axios.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const currentPath = window.location.pathname;

    if (config.method !== "get") {
      config.params = {
        ...config.params,
        auditPage: currentPath,
      };
    }
  }
  return config;
});

// RESPONSE INTERCEPTOR (ADD THIS)
Axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined") {
      if (error?.response?.status === 401) {
        // Redirect to login with unauthorized flag
        window.location.href = `/login?unauthorized=true&redirect=${encodeURIComponent(window.location.pathname)}`; // or router.push("/login")
      }
    }

    return Promise.reject(error);
  },
);

export default Axios;
