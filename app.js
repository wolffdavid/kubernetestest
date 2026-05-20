const express = require('express');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: 5432,
  database: process.env.DB_NAME || 'meinedb',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'secret'
});

app.get('/', (req, res) => {
  console.log('Request auf /');
  res.send('Hallo von meiner Express-App v2!');
});

app.get('/status', (req, res) => {
  console.log('Request auf /status');
  res.json({ status: 'ok', version: '1.0.0' });
});

app.get('/db', async (req, res) => {
  console.log('Request auf /db');
  try {
    const result = await pool.query('SELECT NOW() as zeit');
    res.json({ datenbankzeit: result.rows[0].zeit });
  } catch (err) {
    console.error('Datenbankfehler:', err.message);
    res.status(500).json({ fehler: err.message });
  }
});
app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(3000, () => {
  console.log('Server läuft auf Port 3000');
});
