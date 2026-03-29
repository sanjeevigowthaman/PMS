const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/create", authMiddleware, roleMiddleware(['Super Admin', 'Project Head', 'Project Lead']), taskController.createTask);
router.get("/project/:projectId", authMiddleware, taskController.getTasksByProject);
router.put("/:id", authMiddleware, taskController.updateTask);
router.delete("/:id", authMiddleware, roleMiddleware(['Super Admin', 'Project Head', 'Project Lead']), taskController.deleteTask);

module.exports = router;