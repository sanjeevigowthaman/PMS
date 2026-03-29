const ROLES = require("../config/roles");

const authorizeRole = (allowedRoles = []) => (req, res, next) => {
  try {
    if (!req.user || !req.user.role_name) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const userRole = String(req.user.role_name).trim();
    const normalizedAllowed = allowedRoles.map((r) => String(r).trim());

    if (!normalizedAllowed.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden: insufficient role permissions" });
    }

    next();
  } catch (error) {
    console.error("authorizeRole error", error);
    return res.status(500).json({ message: "Server error checking permissions" });
  }
};

module.exports = authorizeRole;
module.exports.ROLES = ROLES;