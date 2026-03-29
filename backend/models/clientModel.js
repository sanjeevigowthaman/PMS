const db = require("../config/db");

exports.createClient = async (data) => {
  const sql = `INSERT INTO clients (company_name, contact_person, email, phone, address, gst_number, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  const [result] = await db.query(sql, [
    data.company_name, data.contact_person, data.email, data.phone, data.address, data.gst_number, data.notes, data.status || 'active'
  ]);
  return result;
};

exports.getAllClients = async () => {
  const [rows] = await db.query("SELECT * FROM clients ORDER BY created_at DESC");
  return rows;
};

exports.getClientById = async (id) => {
  const [rows] = await db.query("SELECT * FROM clients WHERE id = ?", [id]);
  return rows;
};

exports.updateClient = async (id, data) => {
  const sql = `UPDATE clients SET company_name=?, contact_person=?, email=?, phone=?, address=?, gst_number=?, notes=?, status=? WHERE id=?`;
  const [result] = await db.query(sql, [
    data.company_name, data.contact_person, data.email, data.phone, data.address, data.gst_number, data.notes, data.status, id
  ]);
  return result;
};

exports.deleteClient = async (id) => {
  const [result] = await db.query("DELETE FROM clients WHERE id=?", [id]);
  return result;
};