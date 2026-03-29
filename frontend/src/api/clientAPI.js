import API from "./axios";

export const getClientsAPI    = ()     => API.get("/clients/all");
export const createClientAPI  = (data) => API.post("/clients/create", data);
export const updateClientAPI  = (id, data) => API.put(`/clients/${id}`, data);
export const deleteClientAPI  = (id) => API.delete(`/clients/${id}`);
