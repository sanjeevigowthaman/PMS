const express = require("express");
const router = express.Router();

const commentController = require("../controllers/commentController");
const authMiddleware = require("../middleware/authMiddleware");

// Add comment
router.post("/create", authMiddleware, commentController.addComment);

// Get comments by task
router.get("/task/:taskId", authMiddleware, commentController.getCommentsByTask);

// Delete comment
router.delete("/:commentId", authMiddleware, commentController.deleteComment);

module.exports = router;