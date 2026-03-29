import API from "./axios";

export const getTasksAPI        = (projectId) => API.get(`/tasks/project/${projectId}`);
export const createTaskAPI      = (data)      => API.post("/tasks/create", data);
export const updateTaskStatusAPI = (id, data) => API.patch(`/tasks/${id}/status`, data);