import axios from "axios";

const baseUrl = import.meta.env.VITE_API_URL;

const apiInstance = axios.create({
  baseURL: baseUrl,
});

apiInstance.interceptors.request.use(
  (config) => {
    const storedUserData = sessionStorage.getItem("userData");
    const token = storedUserData ? JSON.parse(storedUserData)?.access_token : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default apiInstance;
