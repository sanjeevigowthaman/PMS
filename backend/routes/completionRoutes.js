const express = require("express");
const router = express.Router();
const completionController = require("../controllers/completionController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/create", authMiddleware, roleMiddleware(['Super Admin', 'Project Head']), completionController.completeProject);
router.get("/:projectId", authMiddleware, completionController.getProjectCompletion);

module.exports = router;
