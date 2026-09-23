import axios from "axios";

const API_URL = "https://localhost:7264/api/AI";

export const getAIRecommendation = async (data) => {
    return await axios.post(`${API_URL}/recommend`, data);
};