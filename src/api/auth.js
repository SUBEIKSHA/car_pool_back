import axios from "axios";

const BASE_URL = "http://localhost:8081/api/users"; // your Spring Boot backend

export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${BASE_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const loginUser = async (loginData) => {
  try {
    const response = await axios.post(`${BASE_URL}/login`, loginData);
    return response.data; // should return JWT token
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
