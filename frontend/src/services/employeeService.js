import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

const loginEmployee = async (email, password) => {
  const response = await axios.post(`${API_URL}/employee/login`, {
    email,
    password,
  });

  return response.data; // gồm admin info + accessToken + refreshToken
};

const signupEmployee = async (
  email,
  password,
  firstName,
  lastName,
  phoneNumber,
  address,
  role
) => {
  const token = getAccessToken();
  const response = await axios.post(
    `${API_URL}/employee/add`,
    {
      email,
      password: password || "TeachMate@123",
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      phoneNumber: phoneNumber.toString(),
      address,
      role,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

const getMe = async () => {
  const token = getAccessToken();
  const response = await axios.get(`${API_URL}/employee/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const getAllEmployees = async () => {
  const token = getAccessToken();
  const response = await axios.get(`${API_URL}/employee/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const deleteEmployee = async (id) => {
  const token = getAccessToken();
  const response = await axios.delete(`${API_URL}/employee/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const updateEmployee = async (id, data) => {
  const token = getAccessToken();
  const response = await axios.put(`${API_URL}/employee/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export {
  loginEmployee,
  getMe,
  signupEmployee,
  getAllEmployees,
  deleteEmployee,
  updateEmployee,
};
