(async () => {
  try {
    const r = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@pms.com', password: 'admin123' })
    });

    const data = await r.json();
    if (!r.ok) {
      console.error('ERR', data);
      process.exit(1);
    }
    console.log('login', JSON.stringify(data, null, 2));

    const token = data.token;
    const r2 = await fetch('http://localhost:5000/api/project-members/test-auth', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const d2 = await r2.json();
    console.log('test-auth', r2.status, JSON.stringify(d2, null, 2));
  } catch (e) {
    console.error('ERR', e.message);
    process.exit(1);
  }
})();