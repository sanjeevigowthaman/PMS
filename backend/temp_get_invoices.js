const http = require('http');
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OCwiZW1haWwiOiJhZG1pbkBwbXMuY29tIiwicm9sZSI6IlRlYW0gTWVtYmVyIiwiaWF0IjoxNzc0NjI0NDMxLCJleHAiOjE3NzQ3MTA4MzF9.mNfJJkcHvNgp_p5skzR4aVjqxz9rYqxz-KmV2owrH0w';
const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/invoices/all',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
};
const req = http.request(options, (res) => {
  let chunks = '';
  res.on('data', (c) => (chunks += c));
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log('body', chunks);
  });
});
req.on('error', console.error);
req.end();