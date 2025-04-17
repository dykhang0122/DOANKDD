import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = "http://localhost:8000/v1";

const loginAdmin = async (email, password) => {
  const response = await axios.post(`${API_URL}/admin/login`, {
    email,
    password,
  });

  return response.data; // gồm admin info + accessToken + refreshToken
};

const getMe = async () => {
  const token = getAccessToken();
  const response = await axios.get(`${API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export { loginAdmin, getMe };
