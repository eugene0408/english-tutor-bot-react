import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL;
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Tunnel-Skip-Anti-Phishing-Threshold': 'true',
  },
});

export const loadTopics = async () => {
  const response = await api.get('/api/topics');
  return Array.isArray(response.data?.topics) ? response.data.topics : [];
};

export const loadUserSettings = async (userId) => {
  const response = await api.get(`/api/settings/${userId}`);
  return response.data;
};

export const updateUserSettings = async (updatedSettings) => {
  if (!updatedSettings?.userId) {
    return false;
  }

  try {
    const response = await api.post('/api/settings/update', {
      user_id: Number(updatedSettings.userId),
      level: updatedSettings.level,
    });
    return response.data?.status === 'success';
  } catch (error) {
    console.error('Settings saving error: ', error);
    return false;
  }
};

export const sendActionToBot = async (userId, actionName, topicId = null) => {
  if (!userId) {
    return false;
  }

  try {
    const payload = {
      user_id: Number(userId),
      action: actionName,
    };

    if (topicId) {
      payload.topic_id = topicId;
    }

    const response = await api.post('/api/bot/action', payload);
    return response.data?.status !== 'error';
  } catch (error) {
    console.error('Action handling error:', error.response?.data || error.message);
    return false;
  }
};
