import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

const getAllServices = async () => {
  const token = getAccessToken();
  const response = await axios.get(`${API_URL}/service`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const createService = async (service) => {
  const token = getAccessToken();
  const response = await axios.post(`${API_URL}/service`, service, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const updateService = async (id, service) => {
  const token = getAccessToken();
  const response = await axios.put(`${API_URL}/service/${id}`, service, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const deleteService = async (id) => {
  const token = getAccessToken();
  const response = await axios.delete(`${API_URL}/service/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export default {
  getAllServices,
  createService,
  updateService,
  deleteService,
};
