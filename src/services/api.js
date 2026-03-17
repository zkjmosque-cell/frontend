import axios from "axios";

const API = axios.create({
    baseURL: "https://mjm-backend-buvj.onrender.com/api",
});

export default API;