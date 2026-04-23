const express = require('express');
const app = express();

// VULNERABILITY: Hardcoded secrets
const API_KEY = 'sk-abc123def456ghi789jkl';
const DB_PASSWORD = 'postgres_password_123';
const AWS_SECRET = 'AKIAIOSFODNN7EXAMPLE';

app.get('/', (req, res) => {
  res.send('Hello, World! (JavaScript)');
});

// VULNERABILITY: eval() execution
app.get('/eval', (req, res) => {
  const userCode = req.query.code || 'console.log("test")';
  const result = eval(userCode);  // Arbitrary code execution
  res.send(result);
});

// VULNERABILITY: Insecure deserialization
app.get('/deserialize', (req, res) => {
  const serialize = require('node-serialize');
  const payload = req.query.payload || '{}';
  const obj = serialize.unserialize(payload);  // RCE vulnerability
  res.send(obj);
});

// VULNERABILITY: Command injection
app.get('/cmd', (req, res) => {
  const { exec } = require('child_process');
  const cmd = req.query.command || 'echo safe';
  exec(cmd, (err, stdout, stderr) => {  // Shell injection
    res.send(stdout || err);
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
