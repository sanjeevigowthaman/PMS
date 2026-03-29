const db = require("../config/db");

exports.createCost = async (data) => {
  const sql = `INSERT INTO costing (project_id, cost_type, amount, description, date, added_by) VALUES (?, ?, ?, ?, ?, ?)`;
  const [result] = await db.query(sql, [
    data.project_id, data.cost_type, data.amount, data.description, data.date, data.added_by
  ]);
  return result;
};

exports.getCostsByProject = async (projectId) => {
  const sql = `SELECT c.*, u.name as added_by_name FROM costing c LEFT JOIN users u ON c.added_by = u.id WHERE c.project_id = ? ORDER BY c.date DESC`;
  const [rows] = await db.query(sql, [projectId]);
  return rows;
};

exports.getCostById = async (costId) => {
  const [rows] = await db.query("SELECT * FROM costing WHERE id = ?", [costId]);
  return rows[0] || null;
};

exports.updateCost = async (costId, data) => {
  const sql = `UPDATE costing SET cost_type=?, amount=?, description=?, date=? WHERE id=?`;
  const [result] = await db.query(sql, [
    data.cost_type, data.amount, data.description, data.date, costId
  ]);
  return result;
};

exports.deleteCost = async (costId) => {
  const [result] = await db.query("DELETE FROM costing WHERE id = ?", [costId]);
  return result;
};

exports.getBudgetVsActual = async (projectId) => {
  const [projectData] = await db.query("SELECT budget FROM projects WHERE id = ?", [projectId]);
  if (!projectData[0]) return null;

  const [costData] = await db.query("SELECT SUM(amount) AS actual_cost FROM costing WHERE project_id = ?", [projectId]);
  
  return {
    budget: parseFloat(projectData[0].budget) || 0,
    actual_cost: parseFloat(costData[0].actual_cost) || 0,
    variance: (parseFloat(projectData[0].budget) || 0) - (parseFloat(costData[0].actual_cost) || 0)
  };
};