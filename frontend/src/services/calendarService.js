import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

const getAvailableTime = async (date) => {
  const response = await axios.get(`${API_URL}/available-time`, date);
  return response.data;
};

export { getAvailableTime };
