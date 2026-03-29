const db = require("../config/db");

// Overview Cards Data
exports.getOverviewStats = async () => {

  const [projects]    = await db.query("SELECT COUNT(*) AS total FROM projects");
  const [active]      = await db.query("SELECT COUNT(*) AS total FROM projects WHERE status = 'In Progress'");
  const [completed]   = await db.query("SELECT COUNT(*) AS total FROM projects WHERE status = 'Completed'");
  const [pendingInv]  = await db.query("SELECT COUNT(*) AS total FROM invoices WHERE status = 'Unpaid'");
  const [revenue]     = await db.query("SELECT COALESCE(SUM(amount), 0) AS total FROM invoices WHERE status = 'Paid'");
  const [expenses]    = await db.query("SELECT COALESCE(SUM(amount), 0) AS total FROM costing");
  const [overdueInv]  = await db.query("SELECT COUNT(*) AS total FROM invoices WHERE status = 'Overdue'");

  const revenueVal  = parseFloat(revenue[0].total);
  const expenseVal  = parseFloat(expenses[0].total);

  return {
    total_projects:    projects[0].total,
    active_projects:   active[0].total,
    completed_projects: completed[0].total,
    pending_invoices:  pendingInv[0].total,
    overdue_invoices:  overdueInv[0].total,
    revenue:           revenueVal,
    expenses:          expenseVal,
    profit:            revenueVal - expenseVal
  };

};


// Project Status for Pie Chart
exports.getProjectStatusChart = async () => {
  const sql = `
    SELECT status, COUNT(*) AS count
    FROM projects
    GROUP BY status
  `;
  const [rows] = await db.query(sql);
  return rows;
};


// Revenue vs Expenses Monthly for Bar Chart
exports.getMonthlyFinancials = async () => {
  const revenueSql = `
    SELECT 
      MONTH(issued_date) AS month,
      MONTHNAME(issued_date) AS month_name,
      SUM(amount) AS revenue
    FROM invoices
    WHERE status = 'Paid'
    AND YEAR(issued_date) = YEAR(CURDATE())
    GROUP BY MONTH(issued_date), MONTHNAME(issued_date)
    ORDER BY month ASC
  `;

  const expenseSql = `
    SELECT
      MONTH(date) AS month,
      MONTHNAME(date) AS month_name,
      SUM(amount) AS expenses
    FROM costing
    WHERE YEAR(date) = YEAR(CURDATE())
    GROUP BY MONTH(date), MONTHNAME(date)
    ORDER BY month ASC
  `;

  const [revenueRows] = await db.query(revenueSql);
  const [expenseRows] = await db.query(expenseSql);

  return { revenue: revenueRows, expenses: expenseRows };
};


// Project Progress Table
exports.getProjectProgress = async () => {
  const sql = `
    SELECT
      p.id,
      p.name            AS project_name,
      p.status,
      p.priority,
      p.budget,
      p.completion_percent,
      c.company_name    AS client_name,
      u.name            AS project_head_name,
      COALESCE(SUM(co.amount), 0) AS actual_cost
    FROM projects p
    LEFT JOIN clients c   ON p.client_id     = c.id
    LEFT JOIN users u     ON p.project_head  = u.id
    LEFT JOIN costing co  ON p.id            = co.project_id
    GROUP BY p.id
    ORDER BY p.created_at DESC
    LIMIT 10
  `;

  const [rows] = await db.query(sql);
  return rows;
};


// Tasks Overview
exports.getTasksOverview = async () => {

  const [dueToday]   = await db.query("SELECT COUNT(*) AS total FROM tasks WHERE due_date = CURDATE() AND status != 'Completed'");
  const [overdue]    = await db.query("SELECT COUNT(*) AS total FROM tasks WHERE due_date < CURDATE() AND status != 'Completed'");
  const [inProgress] = await db.query("SELECT COUNT(*) AS total FROM tasks WHERE status = 'In Progress'");
  const [completed]  = await db.query("SELECT COUNT(*) AS total FROM tasks WHERE status = 'Completed'");

  const recentSql = `
    SELECT 
      t.id,
      t.task_name,
      t.status,
      t.due_date,
      t.priority,
      p.name AS project_name
    FROM tasks t
    LEFT JOIN projects p ON t.project_id = p.id
    WHERE t.due_date <= DATE_ADD(CURDATE(), INTERVAL 3 DAY)
    AND t.status != 'Completed'
    ORDER BY t.due_date ASC
    LIMIT 5
  `;

  const [recentTasks] = await db.query(recentSql);

  return {
    due_today:   dueToday[0].total,
    overdue:     overdue[0].total,
    in_progress: inProgress[0].total,
    completed:   completed[0].total,
    recent_tasks: recentTasks
  };

};


// Recent Activity Logs
exports.getRecentActivity = async () => {
  const sql = `
    SELECT
      a.id,
      a.action,
      a.module,
      a.description,
      a.created_at,
      u.name  AS user_name,
      u.email AS user_email
    FROM activity_logs a
    LEFT JOIN users u ON a.user_id = u.id
    ORDER BY a.created_at DESC
    LIMIT 10
  `;

  const [rows] = await db.query(sql);
  return rows;
};


// Invoice Summary
exports.getInvoiceSummary = async () => {
  const sql = `
    SELECT
      status,
      COUNT(*)     AS count,
      SUM(amount)  AS total_amount
    FROM invoices
    GROUP BY status
  `;

  const [rows] = await db.query(sql);
  return rows;
};


// Team Performance
exports.getTeamPerformance = async () => {
  const sql = `
    SELECT
      u.id,
      u.name,
      COUNT(t.id)                                          AS total_tasks,
      SUM(t.status = 'Completed')                         AS completed_tasks,
      ROUND(SUM(t.status = 'Completed') / COUNT(t.id) * 100) AS productivity
    FROM users u
    LEFT JOIN tasks t ON t.assigned_to = u.id
    GROUP BY u.id
    HAVING total_tasks > 0
    ORDER BY completed_tasks DESC
    LIMIT 5
  `;

  const [rows] = await db.query(sql);
  return rows;
};


// Recent Files
exports.getRecentFiles = async () => {
  const sql = `
    SELECT
      f.id,
      f.original_name,
      f.file_type,
      f.file_size,
      f.created_at,
      p.name  AS project_name,
      u.name  AS uploaded_by_name
    FROM files f
    LEFT JOIN projects p ON f.project_id = p.id
    LEFT JOIN users u    ON f.uploaded_by = u.id
    ORDER BY f.created_at DESC
    LIMIT 5
  `;

  const [rows] = await db.query(sql);
  return rows;
};