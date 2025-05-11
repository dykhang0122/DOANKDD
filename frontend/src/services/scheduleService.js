import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const getAvailableTime = async (dateStr) => {
  const response = await axios.get(
    `${API_URL}/schedule/available-time?date=${dateStr}`
  );
  return response.data;
};

const getMonthSchedule = async (employeeId, monthStr) => {
  const response = await axios.get(
    `${API_URL}/schedule/monthly-status?employeeId=${employeeId}&month=${monthStr}`
  );
  return response.data;
};

export default {
  getAvailableTime,
  getMonthSchedule,
};
