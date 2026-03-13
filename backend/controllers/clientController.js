const clientModel = require("../models/clientModel");

exports.addClient = (req, res) => {

  const data = req.body;

  clientModel.createClient(data, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Client created successfully",
      clientId: result.insertId
    });
  });
};

exports.getClients = (req, res) => {

  clientModel.getAllClients((err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);
  });
};