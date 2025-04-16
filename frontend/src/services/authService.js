import axios from "axios";

const API_URL = "http://localhost:8000/v1";

export const loginAdmin = async (email, password) => {
  const response = await axios.post(`${API_URL}/admin/login`, {
    email,
    password,
  });

  return response.data; // gồm admin info + accessToken + refreshToken
};
