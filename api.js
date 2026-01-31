import axios from "axios";

// Base URL of backend
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add token automatically if logged in
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); // token stored after login
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;