const db = require("../config/db");


// Add Comment
exports.addComment = async (req, res) => {
  try {

    const { task_id, user_id, comment } = req.body;

    if (!task_id || !user_id || !comment) {
      return res.status(400).json({
        message: "task_id, user_id and comment are required"
      });
    }

    const sql = `
      INSERT INTO task_comments (task_id, user_id, comment)
      VALUES (?, ?, ?)
    `;

    const [result] = await db.query(sql, [task_id, user_id, comment]);

    res.status(201).json({
      message: "Comment added successfully",
      commentId: result.insertId
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};


// Get Comments for Task
exports.getTaskComments = async (req, res) => {
  try {

    const taskId = req.params.taskId;

    const sql = `
      SELECT 
        task_comments.id,
        task_comments.comment,
        task_comments.created_at,
        task_comments.task_id,
        users.id   AS user_id,
        users.name AS user_name
      FROM task_comments
      JOIN users ON task_comments.user_id = users.id
      WHERE task_id = ?
      ORDER BY created_at DESC
    `;

    const [rows] = await db.query(sql, [taskId]);

    res.status(200).json(rows);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};
