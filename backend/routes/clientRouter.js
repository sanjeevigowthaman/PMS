const express = require("express");
const router = express.Router();

const clientController = require("../controllers/clientController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/create", authMiddleware, clientController.addClient);
router.get("/all", authMiddleware, clientController.getClients);

module.exports = router;