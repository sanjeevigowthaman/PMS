const db = require("../config/db");

exports.getAllLogs = async () => {
  const sql = `
    SELECT a.*, u.name as user_name 
    FROM activity_logs a 
    LEFT JOIN users u ON a.user_id = u.id 
    ORDER BY a.created_at DESC
  `;
  const [rows] = await db.query(sql);
  return rows;
};

exports.getLogsByUser = async (userId) => {
  const sql = `
    SELECT a.*, u.name as user_name 
    FROM activity_logs a 
    LEFT JOIN users u ON a.user_id = u.id 
    WHERE a.user_id = ?
    ORDER BY a.created_at DESC
  `;
  const [rows] = await db.query(sql, [userId]);
  return rows;
};