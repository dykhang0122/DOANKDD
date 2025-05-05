import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

// 👇 Gộp vào thành một kiểu
interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

interface ApiResponse<T> {
  status: string;
  data: T;
}

interface Employee {
  email: string;
  role: number;
  firstName: string;
  lastName: string;
  fullName: string;
  phone: string;
  address: string;
  avatar_url: string;
}

const loginEmployee = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await axios.post<LoginResponse>(
    `${API_URL}/employee/login`,
    payload
  );
  return response.data;
};

const getMe = async (): Promise<ApiResponse<Employee>> => {
  const token = getAccessToken();
  const response = await axios.get<ApiResponse<Employee>>(
    `${API_URL}/auth/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export { loginEmployee, getMe };
export type { LoginRequest, LoginResponse, Employee };
