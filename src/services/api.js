import axios from "axios";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "https://zkjm-backend.onrender.com/api", // ✅ hosted fallback
    withCredentials: true
});

export default api;