const db = require("../config/db");

// Add member to project
exports.addMember = async (data) => {
  const [result] = await db.query(
    "INSERT INTO project_members (project_id, user_id, role) VALUES (?, ?, ?)",
    [data.projectId, data.userId, data.role]
  );
  return result;
};

// Get all members of a project
exports.getProjectMembers = async (projectId) => {
  const [rows] = await db.query(`
    SELECT pm.*, u.name, u.email
    FROM project_members pm
    JOIN users u ON pm.user_id = u.id
    WHERE pm.project_id = ?
  `, [projectId]);
  return rows;
};

// Update member role
exports.updateMemberRole = async (projectId, userId, role) => {
  const [result] = await db.query(
    "UPDATE project_members SET role = ? WHERE project_id = ? AND user_id = ?",
    [role, projectId, userId]
  );
  return result;
};

// Remove member
exports.removeMember = async (projectId, userId) => {
  const [result] = await db.query(
    "DELETE FROM project_members WHERE project_id = ? AND user_id = ?",
    [projectId, userId]
  );
  return result;
};

// Check if member exists
exports.findOne = async (projectId, userId) => {
  const [rows] = await db.query(
    "SELECT * FROM project_members WHERE project_id = ? AND user_id = ?",
    [projectId, userId]
  );
  return rows[0] || null;
};

// Find one and update
exports.findOneAndUpdate = async (projectId, userId, role) => {
  await exports.updateMemberRole(projectId, userId, role);
  const member = await exports.findOne(projectId, userId);
  return member || null;
};

// Find one and delete
exports.findOneAndDelete = async (projectId, userId) => {
  const member = await exports.findOne(projectId, userId);
  if (member) {
    await exports.removeMember(projectId, userId);
    return member;
  }
  return null;
};