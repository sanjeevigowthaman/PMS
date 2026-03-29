import API from "./axios";

export const getAllLogsAPI    = ()       => API.get("/activity-logs/all");
export const getLogsByUserAPI = (userId) => API.get(`/activity-logs/user/${userId}`);