const taskModel = require("../models/taskModel");

exports.createTask = async (req, res) => {
  try {
    const { project_id, task_name, description, assigned_to, start_date, due_date, priority, status } = req.body;
    if (!project_id || !task_name) return res.status(400).json({ message: "project_id and task_name are required" });

    const result = await taskModel.createTask({ project_id, task_name, description, assigned_to, start_date, due_date, priority, status });
    res.status(201).json({ message: "Task created successfully", taskId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTasksByProject = async (req, res) => {
  try {
    const tasks = await taskModel.getTasksByProject(req.params.projectId);
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { task_name, description, assigned_to, start_date, due_date, priority, status } = req.body;
    await taskModel.updateTask(req.params.id, { task_name, description, assigned_to, start_date, due_date, priority, status });
    res.status(200).json({ message: "Task updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    await taskModel.deleteTask(req.params.id);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};