import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/users';

export const registerUser = async (userData) => {
    try{
        const response = await axios.post(`${API_URL}/register`, userData);
        return response.data;
    } catch(error) {
        throw error.response ? error.response.data : new Error("Network Error");
    }
};

export const getAllUsers = async () => {
    try{
        const response = await axios.get(`${API_URL}/all`);
        return response.data;
    } catch(error) {
        throw error.response ? error.response.data : new Error("Network Error");
    }
};

