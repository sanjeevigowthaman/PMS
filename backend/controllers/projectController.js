const projectModel = require("../models/projectModel");

exports.addProject = (req, res) => {

 const data = req.body;

 projectModel.createProject(data, (err, result) => {

  if (err) {
   return res.status(500).json(err);
  }

  res.json({
   message: "Project created successfully",
   projectId: result.insertId
  });

 });

};


exports.getProjects = (req, res) => {

 projectModel.getAllProjects((err, results) => {

  if (err) {
   return res.status(500).json(err);
  }

  res.json(results);

 });

};

exports.getProjectById = (req, res) => {

  const projectId = req.params.id;

  projectModel.getProjectById(projectId, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};