const db = require("../config/db");

exports.completeProject = async (data) => {
  // Compute final tracking logic automatically
  const [costData] = await db.query("SELECT SUM(amount) AS actual_cost FROM costing WHERE project_id = ?", [data.project_id]);
  const [invoiceData] = await db.query("SELECT SUM(amount) AS revenue FROM invoices WHERE project_id = ? AND status = 'Paid'", [data.project_id]);
  
  const final_cost = parseFloat(costData[0].actual_cost) || 0;
  const revenue = parseFloat(invoiceData[0].revenue) || 0;
  const profit = revenue - final_cost;

  const sql = `INSERT INTO project_completions (project_id, completion_date, final_cost, profit, client_feedback) VALUES (?, ?, ?, ?, ?)`;
  const [result] = await db.query(sql, [
    data.project_id, data.completion_date, final_cost, profit, data.client_feedback
  ]);

  // Update original project status to Completed
  await db.query("UPDATE projects SET status = 'Completed', completion_percent = 100 WHERE id = ?", [data.project_id]);

  return result;
};

exports.getCompletionByProject = async (projectId) => {
  const [rows] = await db.query("SELECT * FROM project_completions WHERE project_id = ?", [projectId]);
  return rows[0] || null;
};
