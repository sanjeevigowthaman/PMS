const db = require("../config/db");

const User = {

    createUser: (data, callback) => {
        const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";
        db.query(sql, [data.name, data.email, data.password], callback);
    },

    getUsers: (callback) => {
        const sql = "SELECT id,name,email FROM users";
        db.query(sql, callback);
    }

};

module.exports = User;