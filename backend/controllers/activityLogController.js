const activityLogModel = require("../models/activityLogModel");


// Get All Logs
exports.getAllLogs = async (req, res) => {
  try {

    const logs = await activityLogModel.getAllLogs();

    res.status(200).json(logs);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};


// Get Logs by User
exports.getLogsByUser = async (req, res) => {
  try {

    const userId = req.params.userId;

    const logs = await activityLogModel.getLogsByUser(userId);

    res.status(200).json(logs);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};


// Get Logs by Module
exports.getLogsByModule = async (req, res) => {
  try {

    const module = req.params.module;

    const allowed = ["Task", "Project", "File", "Invoice", "Costing", "Comment"];

    if (!allowed.includes(module)) {
      return res.status(400).json({
        message: "module must be one of: Task, Project, File, Invoice, Costing, Comment"
      });
    }

    const logs = await activityLogModel.getLogsByModule(module);

    res.status(200).json(logs);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }

};