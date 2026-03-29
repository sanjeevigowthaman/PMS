const express = require("express");
const router = express.Router();

const projectController = require("../controllers/projectController");
const projectMemberController = require("../controllers/projectMemberController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

/**
 * @route   POST /api/projects
 * @desc    Create new project
 * @access  Super Admin, Project Head
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["Super Admin", "Project Head"]),
  projectController.addProject
);

/**
 * @route   GET /api/projects
 * @desc    Get all projects
 * @access  All logged-in users
 */
router.get(
  "/",
  authMiddleware,
  projectController.getProjects
);

/**
 * @route   GET /api/projects/:id
 * @desc    Get single project by ID
 * @access  All logged-in users
 */
router.get(
  "/:id",
  authMiddleware,
  projectController.getProjectById
);

/**
 * @route   PUT /api/projects/:id
 * @desc    Update project
 * @access  Super Admin, Project Head, Project Lead
 */
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["Super Admin", "Project Head", "Project Lead"]),
  projectController.updateProject
);

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete project
 * @access  Super Admin only
 */
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["Super Admin"]),
  projectController.deleteProject
);

/**
 * @route   GET /api/projects/:id/members
 * @desc    Get project members
 * @access  All logged-in users
 */
router.get(
  "/:id/members",
  authMiddleware,
  projectMemberController.getMembers
);

/**
 * @route   POST /api/projects/:id/members
 * @desc    Add member to project
 * @access  Super Admin, Project Head
 */
router.post(
  "/:id/members",
  authMiddleware,
  roleMiddleware(["Super Admin", "Project Head"]),
  projectMemberController.addMember
);

/**
 * @route   DELETE /api/projects/:id/members/:userId
 * @desc    Remove member from project
 * @access  Super Admin, Project Head
 */
router.delete(
  "/:id/members/:userId",
  authMiddleware,
  roleMiddleware(["Super Admin", "Project Head"]),
  projectMemberController.removeMember
);

module.exports = router;