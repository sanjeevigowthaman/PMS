const db = require("../config/db");

exports.createProject = async (data) => {
  const sql = `INSERT INTO projects (name, client_id, project_head, project_lead, start_date, end_date, status, priority, description, budget, completion_percent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const [result] = await db.query(sql, [
    data.name, data.client_id, data.project_head, data.project_lead, data.start_date, data.end_date, data.status, data.priority, data.description, data.budget, data.completion_percent
  ]);
  return result;
};

const buildProjectFilter = (filters, isUserScope = false) => {
  const where = [];
  const params = [];

  if (isUserScope) {
    where.push(`(p.project_head = ? OR p.project_lead = ? OR pm.user_id = ?)`);
    params.push(filters.userId, filters.userId, filters.userId);
  }

  if (filters.search) {
    where.push(`p.name LIKE ?`);
    params.push(`%${filters.search}%`);
  }

  if (filters.status) {
    where.push(`p.status = ?`);
    params.push(filters.status);
  }

  if (filters.priority) {
    where.push(`p.priority = ?`);
    params.push(filters.priority);
  }

  if (filters.client_id) {
    where.push(`p.client_id = ?`);
    params.push(filters.client_id);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return { whereSql, params };
};

exports.getAllProjects = async (filters = {}) => {
  const baseSql = `
    SELECT DISTINCT p.*, c.company_name
    FROM projects p
    LEFT JOIN clients c ON p.client_id = c.id
    LEFT JOIN project_members pm ON p.id = pm.project_id
  `;

  const { whereSql, params } = buildProjectFilter(filters, false);
  const sql = `${baseSql} ${whereSql} ORDER BY p.created_at DESC`;
  const [rows] = await db.query(sql, params);
  return rows;
};

exports.getProjectsByUser = async (userId, filters = {}) => {
  const baseSql = `
    SELECT DISTINCT p.*, c.company_name
    FROM projects p
    LEFT JOIN clients c ON p.client_id = c.id
    LEFT JOIN project_members pm ON p.id = pm.project_id
  `;

  const mergedFilters = { ...filters, userId };
  const { whereSql, params } = buildProjectFilter(mergedFilters, true);
  const sql = `${baseSql} ${whereSql} ORDER BY p.created_at DESC`;
  const [rows] = await db.query(sql, params);
  return rows;
};

exports.getProjectById = async (projectId) => {
  const sql = `SELECT p.*, c.company_name FROM projects p LEFT JOIN clients c ON p.client_id = c.id WHERE p.id = ?`;
  console.log('[DEBUG] getProjectById query:', sql, 'params:', [projectId], 'type:', typeof projectId);
  const [rows] = await db.query(sql, [projectId]);
  console.log('[DEBUG] getProjectById rows:', rows);
  return rows[0] || null;
};

exports.updateProject = async (id, data) => {
  const sql = `UPDATE projects SET name=?, client_id=?, project_head=?, project_lead=?, start_date=?, end_date=?, status=?, priority=?, description=?, budget=?, completion_percent=? WHERE id=?`;
  const [result] = await db.query(sql, [
    data.name, data.client_id, data.project_head, data.project_lead, data.start_date, data.end_date, data.status, data.priority, data.description, data.budget, data.completion_percent, id
  ]);
  return result;
};

exports.deleteProject = async (id) => {
  const [result] = await db.query("DELETE FROM projects WHERE id=?", [id]);
  return result;
};