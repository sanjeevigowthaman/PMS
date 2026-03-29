const express = require("express");
const router = express.Router();
const invoiceController = require("../controllers/invoiceController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/create", authMiddleware, roleMiddleware(['Super Admin', 'Project Head']), invoiceController.createInvoice);
router.get("/all", authMiddleware, invoiceController.getAllInvoices);
router.get("/:invoiceId", authMiddleware, invoiceController.getInvoiceById);
router.put("/:invoiceId", authMiddleware, roleMiddleware(['Super Admin', 'Project Head']), invoiceController.updateInvoice);
router.patch("/:invoiceId/status", authMiddleware, roleMiddleware(['Super Admin', 'Project Head']), invoiceController.updateInvoiceStatus);
router.get("/:invoiceId/pdf", authMiddleware, invoiceController.generateInvoicePDF);
router.delete("/:invoiceId", authMiddleware, roleMiddleware(['Super Admin']), invoiceController.deleteInvoice);

module.exports = router;