const reportModel = require("../models/reportModel");
const Parser = require("json2csv").Parser;

const handleExportOrJson = (req, res, data, fileName) => {
  if (req.query.export === 'csv') {
    const json2csvParser = new Parser();
    const csv = json2csvParser.parse(data || []);
    res.header("Content-Type", "text/csv");
    res.attachment(`${fileName}.csv`);
    return res.send(csv);
  }
  res.status(200).json({ success: true, data: data || [] });
};

exports.getFinancialReport = async (req, res) => {
  try {
    const data = await reportModel.getFinancialReport();
    handleExportOrJson(req, res, data, "Financial_Report");
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getProjectReport = async (req, res) => {
  try {
    const data = await reportModel.getProjectReport();
    handleExportOrJson(req, res, data, "Project_Report");
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getTaskReport = async (req, res) => {
  try {
    const data = await reportModel.getTaskReport();
    handleExportOrJson(req, res, data, "Task_Report");
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getClientReport = async (req, res) => {
  try {
    const data = await reportModel.getClientReport();
    handleExportOrJson(req, res, data, "Client_Report");
  } catch (error) { res.status(500).json({ message: error.message }); }
};