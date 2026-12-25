import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getLeaderboard = async () => {
  try {
    const response = await axios.get(`${API_URL}/leaderboard`);
    return response.data;
  } catch (error) {
    console.error('Error fetching leaderboard', error);
    return [];
  }
};

export const submitScore = async (playerName, score) => {
  try {
    const response = await axios.post(`${API_URL}/score`, { playerName, score });
    return response.data;
  } catch (error) {
    console.error('Error submitting score', error);
    return null;
  }
};

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
    return response.data;
  } catch (error) {
    console.error('Error fetching stats', error);
    return null;
  }
};