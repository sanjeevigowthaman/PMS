const commentModel = require("../models/commentModel");
const logActivity = require("../middleware/activityLogger");

// Add Comment
exports.addComment = async (req, res) => {
  try {

    const { task_id, comment } = req.body;
    const user_id = req.user.id;

    if (!task_id || !comment) {
      return res.status(400).json({
        message: "task_id and comment are required"
      });
    }

    const result = await commentModel.createComment({
      task_id,
      user_id,
      comment
    });

    res.status(201).json({
      message: "Comment added successfully",
      commentId: result.insertId
    });

    await logActivity(
      req.user.id, "created", "Comment",
      result.insertId, `Comment added on task ${task_id}`
    );

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};


// Get Comments by Task
exports.getCommentsByTask = async (req, res) => {
  try {

    const taskId = req.params.taskId;

    const comments = await commentModel.getCommentsByTask(taskId);

    res.status(200).json(comments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};


// Delete Comment
exports.deleteComment = async (req, res) => {
  try {

    const commentId = req.params.commentId;

    const comment = await commentModel.getCommentById(commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found"
      });
    }

    // Only the comment owner can delete
    if (comment.user_id !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete your own comments"
      });
    }

    await commentModel.deleteComment(commentId);

    res.status(200).json({
      message: "Comment deleted successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }

};