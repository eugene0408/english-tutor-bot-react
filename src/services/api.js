import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Tunnel-Skip-Anti-Phishing-Threshold': 'true',
  }
})

export const loadUserSettings = async (userId) => {
  const response = await api.get(`/api/settings/${userId}`)
  return response.data
}

export const saveUserSettings = async (updatedSettings) => {
  try {
    await api.post('/api/settings/update', {
      user_id: Number(updatedSettings.userId),
      level: updatedSettings.level,
      temperature_frontend: updatedSettings.temperature,
    })
    return true;
  } catch (error) {
    console.error('Settings saving error: ', error);
    return false;
  }
}

export const sendActionToBot = async (userId, actionName) => {
  try {
    await api.post('api/bot/action', {
      user_id: Number(userId),
      action: actionName,
    })
    return true;
  } catch (error) {
    console.error("Action handling error:", error.response?.data || error.message);
    return false;
  }
}
