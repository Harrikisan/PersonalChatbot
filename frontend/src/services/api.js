import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';


export const chatWithPosemono = async (role, message) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/chat`, { role, message });
    return response.data;
  } catch (error) {
    console.error('Error connecting to backend:', error);
    return { reply: 'Backend not reachable' };
  }
};
