const db = require("../config/db");

exports.getFinancialReport = async () => {
  const sql = `
    SELECT 
      p.id,
      p.name AS project_name, 
      c.company_name AS client_name,
      p.budget,
      COALESCE((SELECT SUM(amount) FROM costing WHERE project_id = p.id), 0) AS total_cost,
      COALESCE((SELECT SUM(amount) FROM invoices WHERE project_id = p.id AND status = 'Paid'), 0) AS paid_amount,
      COALESCE((SELECT SUM(amount) FROM invoices WHERE project_id = p.id AND status != 'Paid'), 0) AS unpaid_amount,
      (p.budget - COALESCE((SELECT SUM(amount) FROM costing WHERE project_id = p.id), 0)) AS budget_remaining
    FROM projects p
    LEFT JOIN clients c ON p.client_id = c.id
  `;
  const [rows] = await db.query(sql);
  return rows;
};

exports.getProjectReport = async () => {
  const sql = `
    SELECT 
      p.id,
      p.name AS project_name, 
      c.company_name AS client_name, 
      p.status, 
      p.budget,
      (SELECT COUNT(*) FROM tasks WHERE project_id = p.id) AS total_tasks,
      (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND status = 'Completed') AS completed_tasks,
      COALESCE((SELECT SUM(amount) FROM costing WHERE project_id = p.id), 0) AS actual_cost,
      (p.budget - COALESCE((SELECT SUM(amount) FROM costing WHERE project_id = p.id), 0)) AS budget_remaining
    FROM projects p
    LEFT JOIN clients c ON p.client_id = c.id
  `;
  const [rows] = await db.query(sql);
  return rows;
};

exports.getTaskReport = async () => {
  const sql = `
    SELECT 
      t.id,
      t.task_name,
      p.name AS project_name,
      u.name AS assigned_to_name,
      t.priority,
      t.status,
      t.due_date
    FROM tasks t
    LEFT JOIN projects p ON t.project_id = p.id
    LEFT JOIN users u ON t.assigned_to = u.id
    ORDER BY t.created_at DESC
  `;
  const [rows] = await db.query(sql);
  return rows;
};

exports.getClientReport = async () => {
  const sql = `
    SELECT 
      c.id,
      c.company_name,
      c.contact_person,
      (SELECT COUNT(*) FROM projects WHERE client_id = c.id) AS total_projects,
      (SELECT COUNT(*) FROM projects WHERE client_id = c.id AND status != 'Completed') AS active_projects,
      (SELECT COUNT(*) FROM projects WHERE client_id = c.id AND status = 'Completed') AS completed_projects,
      COALESCE((SELECT SUM(amount) FROM invoices WHERE client_id = c.id AND status = 'Paid'), 0) AS total_paid,
      COALESCE((SELECT SUM(amount) FROM invoices WHERE client_id = c.id AND status != 'Paid'), 0) AS total_pending
    FROM clients c
  `;
  const [rows] = await db.query(sql);
  return rows;
};