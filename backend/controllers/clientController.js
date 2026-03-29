const clientModel = require("../models/clientModel");

exports.addClient = async (req, res) => {
  try {
    const { company_name, contact_person, email, phone, address, gst_number, notes, status } = req.body;
    if (!company_name || !contact_person || !email) {
      return res.status(400).json({ message: "company_name, contact_person and email are required" });
    }
    const result = await clientModel.createClient({ company_name, contact_person, email, phone, address, gst_number, notes, status });
    res.status(201).json({ message: "Client created successfully", clientId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getClients = async (req, res) => {
  try {
    const clients = await clientModel.getAllClients();
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateClient = async (req, res) => {
  try {
    const { company_name, contact_person, email, phone, address, gst_number, notes, status } = req.body;
    await clientModel.updateClient(req.params.id, { company_name, contact_person, email, phone, address, gst_number, notes, status });
    res.status(200).json({ message: "Client updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteClient = async (req, res) => {
  try {
    await clientModel.deleteClient(req.params.id);
    res.status(200).json({ message: "Client deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};