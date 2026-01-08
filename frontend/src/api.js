import axios from "axios";

export const getRecommendations = (preference) => {
  return axios.post("http://localhost:5000/recommend", { preference });
};
