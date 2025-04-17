import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";
const API_URL = import.meta.env.VITE_API_URL;

const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}/user/login`, {
    email,
    password,
  });
  return response.data;
};

const registerUser = async (
  email,
  password,
  firstName,
  lastName,
  userName,
  phoneNumber,
  address
) => {
  const token = getAccessToken();
  const response = await axios.post(
    `${API_URL}/user/register`,
    {
      email,
      password,
      firstName,
      lastName,
      userName,
      phoneNumber,
      address,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

const getAllCustomers = async () => {
  const token = getAccessToken();
  const response = await axios.get(`${API_URL}/user/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const deleteCustomer = async (id) => {
  const token = getAccessToken();
  const response = await axios.delete(`${API_URL}/user/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const updateCustomer = async (id, data) => {
  const token = getAccessToken();
  const response = await axios.put(`${API_URL}/user/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const changePassword = async (oldPassword, newPassword) => {
  const token = getAccessToken();
  const response = await axios.put(
    `${API_URL}/user/change-password`,
    {
      oldPassword,
      newPassword,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export default {
  loginUser,
  registerUser,
  getAllCustomers,
  deleteCustomer,
  updateCustomer,
  changePassword,
};
