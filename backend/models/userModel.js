const db = require("../config/db");

// Create User
exports.createUser = (data, callback) => {

    const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

    db.query(
        sql,
        [data.name, data.email, data.password],
        callback
    );

};


// Get Users
exports.getUsers = (callback) => {

    const sql = "SELECT id,name,email FROM users";

    db.query(sql, callback);

};


// Get User By Email (for login)
exports.getUserByEmail = (email, callback) => {

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], callback);

};