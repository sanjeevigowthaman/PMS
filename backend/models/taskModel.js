const db = require("../config/db");

exports.createTask = async (data) => {
  const sql = `INSERT INTO tasks (project_id, task_name, description, assigned_to, start_date, due_date, priority, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  const [result] = await db.query(sql, [
    data.project_id, data.task_name, data.description, data.assigned_to, data.start_date, data.due_date, data.priority || 'Medium', data.status || 'Pending'
  ]);
  return result;
};

exports.getTasksByProject = async (projectId) => {
  const sql = `SELECT t.*, u.name as assigned_user_name FROM tasks t LEFT JOIN users u ON t.assigned_to = u.id WHERE t.project_id = ? ORDER BY t.created_at DESC`;
  const [rows] = await db.query(sql, [projectId]);
  return rows;
};

exports.getTaskById = async (taskId) => {
  const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [taskId]);
  return rows[0] || null;
};

exports.updateTask = async (taskId, data) => {
  const sql = `UPDATE tasks SET task_name=?, description=?, assigned_to=?, start_date=?, due_date=?, priority=?, status=? WHERE id=?`;
  const [result] = await db.query(sql, [
    data.task_name, data.description, data.assigned_to, data.start_date, data.due_date, data.priority, data.status, taskId
  ]);
  return result;
};

exports.deleteTask = async (taskId) => {
  const [result] = await db.query("DELETE FROM tasks WHERE id=?", [taskId]);
  return result;
};