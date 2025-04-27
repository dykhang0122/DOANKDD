import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

const loginAdmin = async (email, password) => {
  const response = await axios.post(`${API_URL}/admin/login`, {
    email,
    password,
  });

  return response.data; // gồm admin info + accessToken + refreshToken
};

const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}/user/login`, {
    email,
    password,
  });

  return response.data; // gồm user info + accessToken + refreshToken
};

const signupAdmin = async (
  email,
  password,
  firstName,
  lastName,
  phoneNumber
) => {
  const response = await axios.post(`${API_URL}/admin/register`, {
    email,
    password,
    firstName,
    lastName,
    phoneNumber,
  });

  return response.data;
};

const signupUser = async (formData) => {
  const response = await axios.post(`${API_URL}/user/register`, formData);
  return response.data;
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

export { loginAdmin, getMe, signupAdmin, loginUser, signupUser };
