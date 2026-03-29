export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone);
};

export const isPositiveNumber = (val) => {
  return !isNaN(val) && Number(val) > 0;
};

export const isDateAfter = (startDate, endDate) => {
  if (!startDate || !endDate) return true;
  return new Date(endDate) >= new Date(startDate);
};

export const validateLogin = (form) => {
  const errors = {};
  if (!form.email)             errors.email    = "Email is required";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email";
  if (!form.password)          errors.password = "Password is required";
  else if (form.password.length < 6)  errors.password = "Password must be at least 6 characters";
  return errors;
};

export const validateClient = (form) => {
  const errors = {};
  if (!form.company_name)   errors.company_name   = "Company name is required";
  if (!form.contact_person) errors.contact_person = "Contact person is required";
  if (!form.email)          errors.email          = "Email is required";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email";
  if (form.phone && !isValidPhone(form.phone)) errors.phone = "Phone must be 10 digits";
  return errors;
};

export const validateProject = (form) => {
  const errors = {};
  if (!form.name) errors.name = "Project name is required";
  if (form.start_date && form.end_date && !isDateAfter(form.start_date, form.end_date)) {
    errors.end_date = "End date must be after start date";
  }
  if (form.budget && !isPositiveNumber(form.budget)) {
    errors.budget = "Budget must be a positive number";
  }
  return errors;
};

export const validateTask = (form) => {
  const errors = {};
  if (!form.project_id) errors.project_id = "Project is required";
  if (!form.task_name)  errors.task_name  = "Task name is required";
  if (form.start_date && form.due_date && !isDateAfter(form.start_date, form.due_date)) {
    errors.due_date = "Due date must be after start date";
  }
  return errors;
};

export const validateUser = (form) => {
  const errors = {};
  if (!form.name)     errors.name     = "Name is required";
  if (!form.email)    errors.email    = "Email is required";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email";
  if (!form.password) errors.password = "Password is required";
  else if (form.password.length < 6)  errors.password = "Password must be at least 6 characters";
  return errors;
};

export const validateInvoice = (form) => {
  const errors = {};
  if (!form.invoice_number) errors.invoice_number = "Invoice number is required";
  if (!form.project_id)     errors.project_id     = "Project is required";
  if (!form.client_id)      errors.client_id      = "Client is required";
  if (!form.amount)         errors.amount         = "Amount is required";
  else if (!isPositiveNumber(form.amount)) errors.amount = "Amount must be positive";
  if (!form.issued_date)    errors.issued_date    = "Issued date is required";
  if (!form.due_date)       errors.due_date       = "Due date is required";
  if (form.issued_date && form.due_date && !isDateAfter(form.issued_date, form.due_date)) {
    errors.due_date = "Due date must be after issued date";
  }
  return errors;
};

export const validateCost = (form) => {
  const errors = {};
  if (!form.project_id) errors.project_id = "Project is required";
  if (!form.amount)     errors.amount     = "Amount is required";
  else if (!isPositiveNumber(form.amount)) errors.amount = "Amount must be positive";
  if (!form.date)       errors.date       = "Date is required";
  return errors;
};