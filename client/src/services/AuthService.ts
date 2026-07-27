import { ErrorHandler } from "@/helper/ErrorHandler";
import axios from "axios";

const api = import.meta.env.VITE_API_URL;



export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  photo?: string;
  role: "admin" | "user";
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface APIResponse {
  success: boolean;
  message: string;
  user?: User;
  error?: string;
}

export const loginApi = async (email: string, password: string) => {
  try {
    const data = await axios.post<APIResponse>(`${api}/auth/login`, { email, password });
    return data;
  } catch (error) {
    ErrorHandler(error);
  }
}
export const registerApi = async (email: string, password: string,name:string,phone:string) => {
  try {
    const data = await axios.post<APIResponse>(`${api}/auth/register`, { email, password,name,phone });
    return data;
  } catch (error) {
    ErrorHandler(error);
  }
}
export const logoutApi = async () => {
  try {
    const data = await axios.post<APIResponse>(`${api}/auth/logout`);
    return data;
  } catch (error) {
    ErrorHandler(error);
  }
}
export const getProfileApi = async () => {
  try {
    const data = await axios.get<APIResponse>(`${api}/auth/me`);
    return data;
  } catch (error) {
    ErrorHandler(error);
  }
}

