const express = require("express");
const router = express.Router();

const projectController = require("../controllers/projectController");
const authMiddleware = require("../middleware/authMiddleware");

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Project route working");
});

// CREATE PROJECT
router.post("/create", authMiddleware, projectController.addProject);

// GET ALL PROJECTS
router.get("/all", authMiddleware, projectController.getProjects);

router.get("/:id", authMiddleware, projectController.getProjectById);

module.exports = router;