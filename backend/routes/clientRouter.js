const express = require("express");
const router = express.Router();
const clientController = require("../controllers/clientController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/create", authMiddleware, roleMiddleware(['Super Admin', 'Project Head']), clientController.addClient);
router.get("/all", authMiddleware, clientController.getClients);
router.put("/:id", authMiddleware, roleMiddleware(['Super Admin', 'Project Head']), clientController.updateClient);
router.delete("/:id", authMiddleware, roleMiddleware(['Super Admin']), clientController.deleteClient);

module.exports = router;