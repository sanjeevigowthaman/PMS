const commentModel = require("../models/commentModel");

exports.addComment = async (req, res) => {
  try {
    const { task_id, comment } = req.body;
    const user_id = req.user.id;

    if (!task_id || !comment) {
      return res.status(400).json({ message: "task_id and comment are required" });
    }

    const result = await commentModel.createComment({ task_id, user_id, comment });

    res.status(201).json({
      message: "Comment added successfully",
      commentId: result.insertId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCommentsByTask = async (req, res) => {
  try {
    const comments = await commentModel.getCommentsByTask(req.params.taskId);
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const commentId = req.params.commentId;
    const comment   = await commentModel.getCommentById(commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own comments" });
    }

    await commentModel.deleteComment(commentId);
    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};