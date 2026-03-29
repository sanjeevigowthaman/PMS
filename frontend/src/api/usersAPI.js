import API from "./axios";

export const getUsersAPI      = ()     => API.get("/users");
export const createUserAPI    = (data) => API.post("/users", data);