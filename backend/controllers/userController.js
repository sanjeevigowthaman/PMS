const bcrypt = require("bcryptjs");
const db = require("../config/db");
const userModel = require("../models/userModel");

exports.createUser = async (req, res) => {
  try {
    const { name, email, phone, password, role_name, department, status } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email, and password are required" });

    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await userModel.createUser({ name, email, phone, password: hashedPassword, role_name, department, status });

    res.status(201).json({ message: "User created successfully", id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await userModel.getUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { name, email, phone, role_name, department, status } = req.body;
    await userModel.updateUser(req.params.id, { name, email, phone, role_name, department, status });
    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await userModel.deleteUser(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const sql = `
      SELECT id, name, email, role_name, department 
      FROM users 
      WHERE id = ?
    `;
    const [rows] = await db.query(sql, [req.user.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: "User not found" });
    const user = rows[0];
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    await db.query("UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?", [name, email, phone, req.user.id]);
    res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};