const User = require("../models/userModel");

// Create User
exports.createUser = (req, res) => {

    const data = req.body;

    User.createUser(data, (err, result) => {
        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message: "User created successfully",
            id: result.insertId
        });
    });

};

// Get Users
exports.getUsers = (req, res) => {

    User.getUsers((err, users) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json(users);

    });

};