const fs = require('fs');
const path = require('path');

const routesDir = path.join(__dirname, 'backend', 'routes');
const files = fs.readdirSync(routesDir).filter(f => f.endsWith('.js'));

files.forEach(file => {
  const filePath = path.join(routesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/'admin'/g, "'Super Admin'");
  content = content.replace(/'project_head'/g, "'Project Head'");
  content = content.replace(/'project_lead'/g, "'Project Lead'");
  content = content.replace(/'team_member'/g, "'Team Member'");
  
  fs.writeFileSync(filePath, content);
});

console.log('Role strings updated in routes.');
