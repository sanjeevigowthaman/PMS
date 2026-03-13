const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// =======================
// Create User
// =======================
exports.createUser = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const data = {
      name: name,
      email: email,
      password: hashedPassword
    };

    User.createUser(data, (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database error",
          error: err
        });
      }

      res.status(201).json({
        message: "User created successfully",
        id: result.insertId
      });

    });

  } catch (error) {

    res.status(500).json({
      message: "Error creating user",
      error: error.message
    });

  }
};


// =======================
// Get Users
// =======================
exports.getUsers = (req, res) => {

  User.getUsers((err, users) => {

    if (err) {
      return res.status(500).json({
        message: "Database error",
        error: err
      });
    }

    res.json(users);

  });

};


// =======================
// Login User
// =======================
exports.loginUser = (req, res) => {

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  User.getUserByEmail(email, async (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Database error",
        error: err
      });
    }

    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = result[0];

    try {

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid password"
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });

    } catch (error) {

      res.status(500).json({
        message: "Authentication error",
        error: error.message
      });

    }

  });

};