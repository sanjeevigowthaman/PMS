import API from "./axios";

export const getProjectFilesAPI = (projectId) => API.get(`/files/project/${projectId}`);
export const getTaskFilesAPI    = (taskId)     => API.get(`/files/task/${taskId}`);
export const uploadFileAPI      = (formData)   => API.post("/files/upload", formData, {
  headers: { "Content-Type": "multipart/form-data" }
});
export const deleteFileAPI      = (id)         => API.delete(`/files/${id}`);