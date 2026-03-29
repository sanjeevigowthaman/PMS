const express = require("express");
const router  = express.Router();

const costingController = require("../controllers/costingController");
const authMiddleware    = require("../middleware/authMiddleware");

router.post("/create",              authMiddleware, costingController.addCost);
router.get("/project/:projectId",   authMiddleware, costingController.getCostsByProject);
router.put("/:costId",              authMiddleware, costingController.updateCost);
router.delete("/:costId",           authMiddleware, costingController.deleteCost);

module.exports = router;