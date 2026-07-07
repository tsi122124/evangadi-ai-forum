import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api`;

export const aiAssistantService = {
  getAnswer: async (question, history = []) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      `${API_URL}/ai-assistant/answer`,
      { question, history },
      {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      },
    );

    return response.data;
  },
};
