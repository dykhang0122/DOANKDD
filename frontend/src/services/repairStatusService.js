import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

const getRepairStatuses = async () => {
  const token = getAccessToken();
  const response = await axios.get(`${API_URL}/repair-status-device`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const updateRepairStatus = async (id, data) => {
  const token = getAccessToken();
  const response = await axios.put(
    `${API_URL}/repair-status-device/${id}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

const deleteRepairStatus = async (id) => {
  const token = getAccessToken();
  const response = await axios.delete(`${API_URL}/repair-status-device/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export default {
  getRepairStatuses,
  updateRepairStatus,
  deleteRepairStatus,
};
