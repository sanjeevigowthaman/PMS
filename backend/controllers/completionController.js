const completionModel = require("../models/completionModel");

exports.completeProject = async (req, res) => {
  try {
    const { project_id, completion_date, client_feedback } = req.body;
    if (!project_id || !completion_date) return res.status(400).json({ message: "project_id and completion_date required." });

    const result = await completionModel.completeProject({ project_id, completion_date, client_feedback });
    res.status(201).json({ message: "Project completed successfully", completeId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectCompletion = async (req, res) => {
  try {
    const data = await completionModel.getCompletionByProject(req.params.projectId);
    if (!data) return res.status(404).json({ message: "Completion report not found" });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
