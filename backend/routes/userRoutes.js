const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createUser,
  getUsers,
  loginUser
} = require("../controllers/userController");

router.post("/create", createUser);

router.post("/login", loginUser);

router.get("/list", authMiddleware, getUsers);

module.exports = router;