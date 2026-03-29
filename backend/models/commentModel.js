const db = require("../config/db");


// Add Comment
exports.createComment = async (data) => {
  const sql = `
    INSERT INTO task_comments (task_id, user_id, comment)
    VALUES (?, ?, ?)
  `;

  const [result] = await db.query(sql, [
    data.task_id,
    data.user_id,
    data.comment
  ]);

  return result;
};


// Get Comments by Task
exports.getCommentsByTask = async (taskId) => {
  const sql = `
    SELECT
      tc.id,
      tc.comment,
      tc.created_at,
      tc.task_id,
      tc.user_id,
      u.name  AS commenter_name,
      u.email AS commenter_email
    FROM task_comments tc
    JOIN users u ON tc.user_id = u.id
    WHERE tc.task_id = ?
    ORDER BY tc.created_at DESC
  `;

  const [rows] = await db.query(sql, [taskId]);
  return rows;
};


// Get Single Comment by ID
exports.getCommentById = async (commentId) => {
  const sql = `
    SELECT
      tc.id,
      tc.comment,
      tc.created_at,
      tc.task_id,
      tc.user_id,
      u.name  AS commenter_name,
      u.email AS commenter_email
    FROM task_comments tc
    JOIN users u ON tc.user_id = u.id
    WHERE tc.id = ?
  `;

  const [rows] = await db.query(sql, [commentId]);
  return rows[0] || null;
};


// Delete Comment
exports.deleteComment = async (commentId) => {
  const sql = `DELETE FROM task_comments WHERE id = ?`;

  const [result] = await db.query(sql, [commentId]);
  return result;
};