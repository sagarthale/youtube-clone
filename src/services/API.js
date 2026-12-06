
import axios from "axios";

const API = axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3"
});

API.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    key: import.meta.env.VITE_YOUTUBE_API_KEY
  };

  return config;
});

export default API;
