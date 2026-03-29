const fileModel   = require("../models/file.model");
const fs          = require("fs");
const path        = require("path");
const db          = require("../config/db");
const logActivity = require("../middleware/activityLogger");

exports.uploadFile = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (!req.body.project_id && !req.body.task_id) {
      return res.status(400).json({ message: "Either project_id or task_id is required" });
    }

    await fileModel.createFile({
      file_name:     file.filename,
      original_name: file.originalname,
      file_path:     file.path,
      file_type:     file.mimetype,
      file_size:     file.size,
      project_id:    req.body.project_id || null,
      task_id:       req.body.task_id    || null,
      uploaded_by:   req.user.id,
      description:   req.body.description || null
    });

    await logActivity(
      req.user.id, "created", "File",
      null, `File uploaded: ${file.originalname}`
    );

    res.status(201).json({
      message: "File uploaded successfully",
      file: {
        original_name: file.originalname,
        file_name:     file.filename,
        file_type:     file.mimetype,
        file_size:     file.size,
        file_path:     file.path
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

exports.getProjectFiles = async (req, res) => {
  try {
    const [files] = await fileModel.getProjectFiles(req.params.projectId);
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTaskFiles = async (req, res) => {
  try {
    const [files] = await fileModel.getTaskFiles(req.params.taskId);
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteFile = async (req, res) => {
  try {
    const fileId = req.params.id;

    const [rows] = await db.query("SELECT * FROM files WHERE id = ?", [fileId]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "File not found" });
    }

    const file = rows[0];

    const filePath = path.join(__dirname, "..", file.file_path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await fileModel.deleteFile(fileId);

    await logActivity(
      req.user.id, "deleted", "File",
      fileId, `File deleted: ${file.original_name}`
    );

    res.status(200).json({ message: "File deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};