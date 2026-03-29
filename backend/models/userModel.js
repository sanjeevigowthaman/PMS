const db = require("../config/db");

exports.createUser = async (data) => {
  const role_name = data.role_name || 'Team Member';
  const status_val = (data.status === 'disabled') ? 0 : 1;

  const sql = "INSERT INTO users (name, email, phone, password, role_name, department, status) VALUES (?,?,?,?,?,?,?)";
  const [result] = await db.query(sql, [
    data.name, data.email, data.phone || null, data.password, 
    role_name, data.department || null, status_val
  ]);
  return result;
};

exports.getUsers = async () => {
  const sql = `
    SELECT id, name, email, phone, role_name, department, 
           IF(status = 1, 'active', 'disabled') as status, 
           created_at 
    FROM users
  `;
  const [rows] = await db.query(sql);
  return rows;
};

exports.getUserByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows;
};

exports.updateUser = async (id, data) => {
  const role_name = data.role_name || 'Team Member';
  const status_val = (data.status === 'disabled') ? 0 : 1;

  const sql = "UPDATE users SET name=?, email=?, phone=?, role_name=?, department=?, status=? WHERE id=?";
  const [result] = await db.query(sql, [
      data.name, data.email, data.phone, role_name, data.department, status_val, id
  ]);
  return result;
};

exports.deleteUser = async (id) => {
  const [result] = await db.query("DELETE FROM users WHERE id=?", [id]);
  return result;
};