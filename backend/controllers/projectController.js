const projectModel = require("../models/projectModel");
const db = require("../config/db");

exports.addProject = async (req, res) => {
  try {
    const { name, client_id, project_head, project_lead, start_date, end_date, status, priority, description, budget, completion_percent } = req.body;
    if (!name) return res.status(400).json({ message: "Project name is required" });

    const allowedStatuses = ["Planning", "In Progress", "On Hold", "Completed", "Cancelled"];
    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Allowed: ${allowedStatuses.join(", ")}` });
    }

    const result = await projectModel.createProject({ name, client_id, project_head, project_lead, start_date, end_date, status, priority, description, budget, completion_percent });
    res.status(201).json({ message: "Project created successfully", projectId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const { search, status, priority, client_id } = req.query;
    const filters = { search, status, priority, client_id };

    let projects;
    const roleName = req.user?.role_name;

    if (roleName === "Super Admin") {
      projects = await projectModel.getAllProjects(filters);
    } else if (roleName === "Project Head" || roleName === "Project Lead") {
      projects = await projectModel.getProjectsByUser(req.user.id, filters);
    } else {
      projects = await projectModel.getProjectsByUser(req.user?.id, filters);
    }

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    console.log('[DEBUG] getProjectById request. URL id:', req.params.id, 'parsed:', projectId);

    if (isNaN(projectId)) {
      console.log('[DEBUG] invalid project ID');
      return res.status(400).json({ message: "Invalid project ID" });
    }

    const project = await projectModel.getProjectById(projectId);
    console.log('[DEBUG] getProjectById response:', project);

    if (!project) {
      console.log('[DEBUG] project not found:', projectId);
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json(project);
  } catch (error) {
    console.error('[DEBUG] Error getting project:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { name, client_id, project_head, project_lead, start_date, end_date, status, priority, description, budget, completion_percent } = req.body;

    const allowedStatuses = ["Planning", "In Progress", "On Hold", "Completed", "Cancelled"];
    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Allowed: ${allowedStatuses.join(", ")}` });
    }

    await projectModel.updateProject(req.params.id, { name, client_id, project_head, project_lead, start_date, end_date, status, priority, description, budget, completion_percent });
    res.status(200).json({ message: "Project updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await projectModel.deleteProject(req.params.id);
    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};