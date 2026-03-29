exports.validateAddMember = (req, res, next) => {
  const { userId, role } = req.body;
  const { projectId } = req.params;

  // Validate userId
  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  if (isNaN(userId) || userId <= 0) {
    return res.status(400).json({ message: "User ID must be a valid positive number" });
  }

  // Validate projectId
  if (!projectId) {
    return res.status(400).json({ message: "Project ID is required" });
  }

  if (isNaN(projectId) || projectId <= 0) {
    return res.status(400).json({ message: "Project ID must be a valid positive number" });
  }

  // Validate role
  if (!role) {
    return res.status(400).json({ message: "Role is required" });
  }

  const validRoles = [
    "Project Head", "Project Lead", "Team Member",
    "Developer", "Designer", "QA Engineer", "Project Manager", "Team Lead"
  ];

  if (!validRoles.includes(role)) {
    return res.status(400).json({
      message: `Invalid role. Allowed: ${validRoles.join(", ")}`
    });
  }

  next();
};