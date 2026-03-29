import API from "./axios";

export const getProjectReportAPI  = () => API.get("/reports/projects");
export const getFinancialReportAPI = () => API.get("/reports/financial");
export const getTaskReportAPI     = () => API.get("/reports/tasks");
export const getClientReportAPI   = () => API.get("/reports/clients");