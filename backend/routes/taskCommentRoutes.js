const express = require("express");
const router = express.Router();

const taskCommentController = require("../controllers/taskCommentController");

// Add comment
router.post("/task-comments", taskCommentController.addComment);

// Get task comments
router.get("/tasks/:taskId/comments", taskCommentController.getTaskComments);

module.exports = router;