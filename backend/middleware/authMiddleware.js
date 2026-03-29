const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    console.log("[AUTH MIDDLEWARE] HEADERS:", req.headers);

    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Access denied. No token provided" });
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ message: "Invalid authorization format" });
    }

    const token = parts[1];
    console.log("[AUTH MIDDLEWARE] TOKEN:", token);

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (jwtError) {
      console.error("[AUTH MIDDLEWARE] JWT verify failed:", jwtError);
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    if (!decoded || !decoded.id || !decoded.email || !decoded.role_name) {
      return res.status(401).json({ message: "JWT payload invalid" });
    }

    req.user = {
      id: decoded.id,
      email: decoded.email,
      role_name: decoded.role_name
    };

    console.log("[AUTH MIDDLEWARE] USER:", req.user);
    next();
  } catch (error) {
    console.error("[AUTH MIDDLEWARE] ERROR:", error);
    return res.status(401).json({ message: "Authentication failed" });
  }
};

module.exports = authMiddleware;