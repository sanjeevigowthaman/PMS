const db = require("../config/db");

exports.createClient = (data, callback) => {
const sql = `
INSERT INTO clients (company_name, contact_person, email, phone)
VALUES (?, ?, ?, ?)
`;

  db.query(sql, [
    data.company_name,
    data.contact_person,
    data.email,
    data.phone
  ], callback);
};

exports.getAllClients = (callback) => {
  db.query("SELECT * FROM clients", callback);
};