const ProjectMember = require("../models/projectMember");
const db = require("../config/db");

// Add member to project
exports.addMember = async (req, res) => {
  try {
    const projectId = req.params.id;
    const { userId, role } = req.body;

    if (!projectId || !userId || !role) {
      return res.status(400).json({ message: "projectId, userId and role are required" });
    }

    // Validate user exists
    const [userRows] = await db.query("SELECT id FROM users WHERE id = ?", [userId]);
    if (userRows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    // Validate project exists
    const [projRows] = await db.query("SELECT id FROM projects WHERE id = ?", [projectId]);
    if (projRows.length === 0) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is already a member
    const existingMember = await ProjectMember.findOne(projectId, userId);
    if (existingMember) {
      return res.status(400).json({
        message: "User is already assigned to this project"
      });
    }

    // Add member
    await ProjectMember.addMember({
      projectId,
      userId,
      role
    });

    console.log(`[PROJECT_MEMBERS] User ${userId} added to project ${projectId} as ${role}`);

    res.status(201).json({
      message: "Member added successfully"
    });

  } catch (error) {
    console.error("[PROJECT_MEMBERS] Add error:", error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: "User is already assigned to this project" });
    }
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Get all project members
exports.getProjectMembers = async (req, res) => {
  try {
    const projectId = req.params.id;

    // Validate project exists
    const [projRows] = await db.query("SELECT id FROM projects WHERE id = ?", [projectId]);
    if (projRows.length === 0) {
      return res.status(404).json({ message: "Project not found" });
    }

    const members = await ProjectMember.getProjectMembers(projectId);

    res.status(200).json(members);

  } catch (error) {
    console.error("[PROJECT_MEMBERS] Get error:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// alias for route handler, to match route naming
exports.getMembers = exports.getProjectMembers;

// Update member role
exports.updateMemberRole = async (req, res) => {
  try {
    const { projectId, userId } = req.params;
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }

    const member = await ProjectMember.findOneAndUpdate(projectId, userId, role);

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    console.log(`[PROJECT_MEMBERS] User ${userId} role updated to ${role} in project ${projectId}`);

    res.json({
      message: "Role updated successfully",
      member
    });

  } catch (error) {
    console.error("[PROJECT_MEMBERS] Update error:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

// Remove member
exports.removeMember = async (req, res) => {
  try {
    const projectId = req.params.id;
    const userId = req.params.userId;

    const member = await ProjectMember.findOneAndDelete(projectId, userId);

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    console.log(`[PROJECT_MEMBERS] User ${userId} removed from project ${projectId}`);

    res.json({
      message: "Member removed successfully"
    });

  } catch (error) {
    console.error("[PROJECT_MEMBERS] Delete error:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};