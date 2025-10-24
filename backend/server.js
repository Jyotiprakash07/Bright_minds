require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const oracledb = require('oracledb');

const app = express();
app.use(cors());
app.use(bodyParser.json());
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'replace_this_with_secure_secret';

function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing token' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Simple Oracle pool initialization
async function initOracle() {
  try {
    await oracledb.createPool({
      user: process.env.ORACLE_USER,
      password: process.env.ORACLE_PASSWORD,
      connectString: process.env.ORACLE_CONNECTION_STRING,
      poolMin: 1,
      poolMax: 4,
    });
    console.log('Oracle pool created');
  } catch (err) {
    console.error('Error creating Oracle pool', err);
    process.exit(1);
  }
}

async function getConnection() {
  return await oracledb.getConnection();
}

// GET student by roll
app.get('/api/students/:roll', async (req, res) => {
  const roll = req.params.roll;
  let conn;
  try {
    conn = await getConnection();
    const result = await conn.execute(
      `SELECT roll, name, email, dept, gpa FROM students WHERE roll = :r`,
      [roll],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

// Admin: list students
app.get('/api/students', authenticate, async (req, res) => {
  let conn;
  try {
    conn = await getConnection();
    const result = await conn.execute(`SELECT roll, name, email, dept, gpa FROM students`, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

// Admin: create student
app.post('/api/students', authenticate, async (req, res) => {
  const { roll, name, email, dept, gpa } = req.body;
  let conn;
  try {
    conn = await getConnection();
    await conn.execute(
      `INSERT INTO students (roll, name, email, dept, gpa) VALUES (:roll, :name, :email, :dept, :gpa)`,
      { roll, name, email, dept, gpa },
      { autoCommit: true }
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

// Admin: update student
app.put('/api/students/:roll', authenticate, async (req, res) => {
  const roll = req.params.roll;
  const { name, email, dept, gpa } = req.body;
  let conn;
  try {
    conn = await getConnection();
    await conn.execute(
      `UPDATE students SET name = :name, email = :email, dept = :dept, gpa = :gpa WHERE roll = :roll`,
      { name, email, dept, gpa, roll },
      { autoCommit: true }
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

// Admin: delete
app.delete('/api/students/:roll', authenticate, async (req, res) => {
  const roll = req.params.roll;
  let conn;
  try {
    conn = await getConnection();
    await conn.execute(`DELETE FROM students WHERE roll = :roll`, [roll], { autoCommit: true });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

const PORT = process.env.PORT || 4000;

// Auth: register
app.post('/api/auth/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing fields' });
  let conn;
  try {
    conn = await getConnection();
    // hashed password
    const hash = await bcrypt.hash(password, 10);
    await conn.execute(
      `INSERT INTO users (username, password_hash, is_admin) VALUES (:u, :p, :a)`,
      { u: username, p: hash, a: 0 },
      { autoCommit: true }
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

// Auth: login
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing fields' });
  let conn;
  try {
    conn = await getConnection();
    const result = await conn.execute(
      `SELECT username, password_hash, is_admin FROM users WHERE username = :u`,
      [username],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    if (!result.rows || result.rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = result.rows[0];
    const ok = await bcrypt.compare(password, user.PASSWORD_HASH || user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ username: user.USERNAME || user.username, isAdmin: (user.IS_ADMIN === 1 || user.is_admin === 1) }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    if (conn) try { await conn.close(); } catch (e) {}
  }
});

initOracle().then(() => {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}).catch(err => {
  console.error('Failed to start', err);
});
