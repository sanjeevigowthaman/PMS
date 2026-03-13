const db = require("../config/db");

exports.createProject = (data, callback) => {

  const sql = `
  INSERT INTO projects
  (name, client_id, project_head, project_lead, start_date, end_date, status, priority, description, budget, completion_percent)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    data.name,
    data.client_id,
    data.project_head,
    data.project_lead,
    data.start_date,
    data.end_date,
    data.status,
    data.priority,
    data.description,
    data.budget,
    data.completion_percent
  ], callback);

};


exports.getAllProjects = (callback) => {

  const sql = `
  SELECT 
    p.id,
    p.name,
    p.client_id,
    c.company_name,
    p.project_head,
    p.project_lead,
    p.start_date,
    p.end_date,
    p.status,
    p.priority,
    p.budget,
    p.completion_percent,
    p.created_at
  FROM projects p
  LEFT JOIN clients c ON p.client_id = c.id
  ORDER BY p.created_at DESC
  `;

  db.query(sql, callback);

};


exports.getProjectById = (projectId, callback) => {

  const sql = `
  SELECT 
    p.*,
    c.company_name
  FROM projects p
  LEFT JOIN clients c ON p.client_id = c.id
  WHERE p.id = ?
  `;

  db.query(sql, [projectId], callback);

};