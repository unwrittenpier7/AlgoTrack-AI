import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("algotrack_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  me: () => api.get("/auth/me")
};

export const profileApi = {
  get: () => api.get("/profile"),
  update: (payload) => api.put("/profile", payload)
};

export const leetcodeApi = {
  getProfile: (username) => api.get(`/leetcode/${username}`)
};

export const analysisApi = {
  getWeakTopics: () => api.get("/analysis/topics")
};

export const aiApi = {
  createStudyPlan: (payload) => api.post("/ai/study-plan", payload),
  createCoachReview: (payload) => api.post("/ai/coach", payload),
  explainProblem: (payload) => api.post("/ai/explain-problem", payload)
};

export const recommendationApi = {
  getRecommendations: () => api.get("/recommendations")
};

export default api;
