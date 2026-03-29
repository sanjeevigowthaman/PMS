const dashboardModel = require("../models/dashboardModel");

exports.getDashboard = async (req, res) => {
  try {
    const [
      overview,
      projectStatus,
      monthlyFinancials,
      projectProgress,
      tasksOverview,
      recentActivity,
      invoiceSummary,
      teamPerformance,
      recentFiles
    ] = await Promise.all([
      dashboardModel.getOverviewStats(),
      dashboardModel.getProjectStatusChart(),
      dashboardModel.getMonthlyFinancials(),
      dashboardModel.getProjectProgress(),
      dashboardModel.getTasksOverview(),
      dashboardModel.getRecentActivity(),
      dashboardModel.getInvoiceSummary(),
      dashboardModel.getTeamPerformance(),
      dashboardModel.getRecentFiles()
    ]);

    res.status(200).json({
      overview,
      charts: {
        project_status:     projectStatus,
        monthly_financials: monthlyFinancials
      },
      project_progress: projectProgress,
      tasks:            tasksOverview,
      recent_activity:  recentActivity,
      invoice_summary:  invoiceSummary,
      team_performance: teamPerformance,
      recent_files:     recentFiles
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOverview = async (req, res) => {
  try {
    const overview = await dashboardModel.getOverviewStats();
    res.status(200).json(overview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTasksOverview = async (req, res) => {
  try {
    const tasks = await dashboardModel.getTasksOverview();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTeamPerformance = async (req, res) => {
  try {
    const team = await dashboardModel.getTeamPerformance();
    res.status(200).json(team);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};