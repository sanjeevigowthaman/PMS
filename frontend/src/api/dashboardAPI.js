import API from "./axios";

export const getDashboardAPI = () => API.get("/dashboard");