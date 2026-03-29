const mysql = require('mysql2/promise');

async function main() {
  const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'pms_db',
  });

  console.log('\n=== ROLES TABLE ===');
  const [roles] = await db.query('SELECT * FROM roles');
  console.table(roles);

  console.log('\n=== USERS TABLE ===');
  const [users] = await db.query(`
    SELECT u.id, u.name, u.email, u.role_id, r.name as role_name
    FROM users u LEFT JOIN roles r ON u.role_id = r.id
  `);
  console.table(users);

  await db.end();
}

main().catch(e => { console.error(e.message); process.exit(1); });
