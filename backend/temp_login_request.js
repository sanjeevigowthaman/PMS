const http = require('http');
const data = JSON.stringify({ email: 'admin@pms.com', password: 'admin123' });
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};
const req = http.request(options, (res) => {
  let chunks = '';
  res.on('data', c => chunks += c);
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log('body', chunks);
  });
});
req.on('error', console.error);
req.write(data);
req.end();