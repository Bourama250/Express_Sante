import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081",
});

API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const login = async (email, password) => {
  const response = await API.post("/auth/login", {
    email,
    password,
  });

  return response.data;
};
export const getUsers = async () => {
  const response = await API.get("/express/users");
  return response.data;
};
