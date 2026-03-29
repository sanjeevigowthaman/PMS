const db = require("../config/db");

const logActivity = async (user_id, action, module_name, record_id, description, old_value = null, new_value = null) => {
  try {
    const sql = `
      INSERT INTO activity_logs 
      (user_id, action, module, record_id, description, old_value, new_value) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    await db.query(sql, [
      user_id,
      action,
      module_name,
      record_id,
      description,
      old_value ? JSON.stringify(old_value) : null,
      new_value ? JSON.stringify(new_value) : null
    ]);
  } catch (error) {
    console.error("Failed to log activity:", error.message);
  }
};

module.exports = logActivity;