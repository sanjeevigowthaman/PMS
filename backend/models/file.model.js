const db = require("../config/db");

const createFile = async (fileData) => {
  const sql = `
    INSERT INTO files 
    (file_name, original_name, file_path, file_type, file_size, project_id, task_id, uploaded_by, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    fileData.file_name,
    fileData.original_name,
    fileData.file_path,
    fileData.file_type,
    fileData.file_size,
    fileData.project_id,
    fileData.task_id,
    fileData.uploaded_by,
    fileData.description
  ];

  return db.query(sql, values);
};

const getProjectFiles = async (projectId) => {
  return db.query(`
    SELECT f.*, u.name AS uploaded_by_name
    FROM files f
    LEFT JOIN users u ON f.uploaded_by = u.id
    WHERE f.project_id = ?
    ORDER BY f.created_at DESC
  `, [projectId]);
};

const getTaskFiles = async (taskId) => {
  return db.query(`
    SELECT f.*, u.name AS uploaded_by_name
    FROM files f
    LEFT JOIN users u ON f.uploaded_by = u.id
    WHERE f.task_id = ?
    ORDER BY f.created_at DESC
  `, [taskId]);
};

const deleteFile = async (id) => {
  return db.query("DELETE FROM files WHERE id = ?", [id]);
};

module.exports = {
  createFile,
  getProjectFiles,
  getTaskFiles,
  deleteFile
};