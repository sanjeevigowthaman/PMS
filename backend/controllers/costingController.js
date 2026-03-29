const costingModel = require("../models/costingModel");

exports.addCost = async (req, res) => {
  try {
    const { project_id, cost_type, amount, description, date } = req.body;
    const added_by = req.user.id;
    const result = await costingModel.createCost({ project_id, cost_type, amount, description, date, added_by });
    res.status(201).json({ message: "Cost created successfully", costId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCostsByProject = async (req, res) => {
  try {
    const costs = await costingModel.getCostsByProject(req.params.projectId);
    const budgetVsActual = await costingModel.getBudgetVsActual(req.params.projectId);
    res.status(200).json({ costs, budgetAnalysis: budgetVsActual });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCost = async (req, res) => {
  try {
    const { cost_type, amount, description, date } = req.body;
    await costingModel.updateCost(req.params.costId, { cost_type, amount, description, date });
    res.status(200).json({ message: "Cost updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCost = async (req, res) => {
  try {
    await costingModel.deleteCost(req.params.costId);
    res.status(200).json({ message: "Cost deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};