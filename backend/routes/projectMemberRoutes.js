const express = require("express");
const router = express.Router();

const controller = require("../controllers/projectMemberController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// health-check route
router.get("/test", (req, res) => {
  res.json({ message: "project member route working" });
});

// auth test route
router.get("/test-auth", authMiddleware, (req, res) => {
  res.json({ message: "Auth working", user: req.user });
});

// add member
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["Super Admin", "Project Head"]),
  controller.addMember
);

// get members by project
router.get(
  "/:projectId",
  authMiddleware,
  controller.getMembers
);

// remove member
router.delete(
  "/:projectId/:userId",
  authMiddleware,
  roleMiddleware(["Super Admin", "Project Head"]),
  controller.removeMember
);

module.exports = router;