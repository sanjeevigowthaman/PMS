import API from "./axios";

export const getInvoicesAPI       = ()         => API.get("/invoices/all");
export const createInvoiceAPI     = (data)     => API.post("/invoices/create", data);
export const updateInvoiceStatusAPI = (id, data) => API.patch(`/invoices/${id}/status`, data);
export const deleteInvoiceAPI     = (id)       => API.delete(`/invoices/${id}`);
export const getInvoicePDFAPI = (id) => API.get(`/invoices/${id}/pdf`, { responseType: "blob" });