const db = require("../config/db");

exports.createInvoice = async (data) => {
  const sql = `INSERT INTO invoices (invoice_number, project_id, client_id, amount, status, issued_date, due_date, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  const [result] = await db.query(sql, [
    data.invoice_number, data.project_id, data.client_id, data.amount, data.status || 'Draft', data.issued_date, data.due_date, data.notes
  ]);
  return result;
};

exports.getAllInvoices = async () => {
  const sql = `SELECT i.*, p.name AS project_name, c.company_name FROM invoices i LEFT JOIN projects p ON i.project_id = p.id LEFT JOIN clients c ON i.client_id = c.id ORDER BY i.created_at DESC`;
  const [rows] = await db.query(sql);
  return rows;
};

exports.getInvoiceById = async (invoiceId) => {
  const [rows] = await db.query("SELECT * FROM invoices WHERE id = ?", [invoiceId]);
  return rows[0] || null;
};

exports.getInvoiceDetails = async (invoiceId) => {
  const sql = `
    SELECT i.*, p.name AS project_name, c.company_name, c.contact_person AS client_contact,
           c.email AS client_email, c.phone AS client_phone, c.address AS client_address
    FROM invoices i
    LEFT JOIN projects p ON i.project_id = p.id
    LEFT JOIN clients c ON i.client_id = c.id
    WHERE i.id = ?
  `;
  const [rows] = await db.query(sql, [invoiceId]);
  return rows[0] || null;
};

exports.getLatestInvoice = async () => {
  const [rows] = await db.query("SELECT * FROM invoices ORDER BY id DESC LIMIT 1");
  return rows[0] || null;
};

exports.updateInvoice = async (invoiceId, data) => {
  const sql = `UPDATE invoices SET invoice_number=?, project_id=?, client_id=?, amount=?, status=?, issued_date=?, due_date=?, notes=? WHERE id=?`;
  const [result] = await db.query(sql, [
    data.invoice_number, data.project_id, data.client_id, data.amount, data.status, data.issued_date, data.due_date, data.notes, invoiceId
  ]);
  return result;
};

exports.updateInvoiceStatus = async (invoiceId, status) => {
  const [result] = await db.query("UPDATE invoices SET status = ? WHERE id = ?", [status, invoiceId]);
  return result;
};

exports.deleteInvoice = async (invoiceId) => {
  const [result] = await db.query("DELETE FROM invoices WHERE id = ?", [invoiceId]);
  return result;
};