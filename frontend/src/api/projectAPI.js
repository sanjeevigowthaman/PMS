import API from "./axios";

export const getProjectsAPI    = ()         => API.get("/projects");
export const getProjectAPI     = (id) => {
  console.log('getProjectAPI called with ID:', id, typeof id);
  return API.get(`/projects/${id}`);
};
export const createProjectAPI  = (data)     => API.post("/projects", data);
export const updateProjectAPI  = (id, data) => API.put(`/projects/${id}`, data);
export const deleteProjectAPI  = (id)       => API.delete(`/projects/${id}`);
export const getMembersAPI     = (id)       => API.get(`/projects/${id}/members`);
export const addMemberAPI      = (id, data) => API.post(`/projects/${id}/members`, data);
export const removeMemberAPI   = (pid, uid) => API.delete(`/projects/${pid}/members/${uid}`);