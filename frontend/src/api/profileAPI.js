import API from "./axios";

export const getProfileAPI    = ()     => API.get("/users/profile");
export const updateProfileAPI = (data) => API.put("/users/profile", data);
export const changePasswordAPI = (data) => API.put("/users/change-password", data);