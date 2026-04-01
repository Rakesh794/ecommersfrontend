import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommersbackend-production-5c76.up.railway.app"
});

export default API;
