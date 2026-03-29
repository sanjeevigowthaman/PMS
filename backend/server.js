require("dotenv").config();

const express = require("express");
const cors    = require("cors");
const path    = require("path");
const fs      = require("fs");

const db = require("./config/db");

// ── Routes ──
const authRoutes          = require("./routes/auth.routes");
const userRoutes          = require("./routes/userRoutes");
const clientRoutes        = require("./routes/clientRouter");
const projectRoutes       = require("./routes/projectRoutes");
const projectMemberRoutes = require("./routes/projectMemberRoutes");
const taskRoutes          = require("./routes/taskRoutes");
const commentRoutes       = require("./routes/commentRoutes");
const fileRoutes          = require("./routes/fileRoutes");
const costingRoutes       = require("./routes/costingRoutes");
const invoiceRoutes       = require("./routes/invoiceRoutes");
const activityLogRoutes   = require("./routes/activityLogRoutes");
const dashboardRoutes     = require("./routes/dashboardRoutes");
const reportRoutes        = require("./routes/reportRoutes");
const completionRoutes    = require("./routes/completionRoutes");

const app = express();

/* ─────────────────────────────
   Auto-Create Upload Folders
───────────────────────────── */
["uploads/projects", "uploads/tasks"].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

/* ─────────────────────────────
   Middleware
───────────────────────────── */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log("➡️", req.method, req.url);
  next();
});

/* ─────────────────────────────
   Static Files
───────────────────────────── */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ─────────────────────────────
   API Routes
───────────────────────────── */
app.use("/api/auth",          authRoutes);
app.use("/api/users",         userRoutes);
app.use("/api/clients",       clientRoutes);
app.use("/api/projects",      projectRoutes);
app.use("/api/tasks",         taskRoutes);
app.use("/api/comments",      commentRoutes);
app.use("/api/files",         fileRoutes);
app.use("/api/costing",       costingRoutes);
app.use("/api/invoices",      invoiceRoutes);
app.use("/api/activity-logs", activityLogRoutes);
app.use("/api/dashboard",     dashboardRoutes);
app.use("/api/reports",       reportRoutes);
app.use("/api/completions",   completionRoutes);
app.use("/api/project-members",  projectMemberRoutes);

/* ─────────────────────────────
   Root Route
───────────────────────────── */
app.get("/", (req, res) => {
  res.send("PMS API Running");
});

/* ─────────────────────────────
   404 Handler
───────────────────────────── */
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

/* ─────────────────────────────
   Global Error Handler
───────────────────────────── */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: "Internal Server Error"
  });
});

/* ─────────────────────────────
   Start Server
───────────────────────────── */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});