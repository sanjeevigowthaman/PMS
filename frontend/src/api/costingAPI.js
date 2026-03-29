import API from "./axios";

export const createCostAPI = (data) => API.post("/costing/create", data);
export const updateCostAPI = (id, data) => API.put(`/costing/${id}`, data);
export const deleteCostAPI = (id) => API.delete(`/costing/${id}`);