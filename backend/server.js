require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 5000;
const APP_NAME = process.env.APP_NAME || 'DevOps Student App';

app.use(cors());
app.use(express.json());

// ─── MySQL Connection Pool ────────────────────────────────────────────────────
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '021204',
  database: process.env.DB_NAME || 'devops_db',
  waitForConnections: true,
  connectionLimit: 10,
});

// ─── Init Table ───────────────────────────────────────────────────────────────
async function initDB() {
  try {
    const conn = await pool.getConnection();
    await conn.query(`
      CREATE TABLE IF NOT EXISTS students (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        fullName    VARCHAR(255) NOT NULL,
        email       VARCHAR(255) NOT NULL,
        phone       VARCHAR(50),
        className   VARCHAR(50),
        created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    conn.release();
    console.log('✅ MySQL connected & students table ready');
  } catch (err) {
    console.error('❌ MySQL error:', err.message);
    setTimeout(initDB, 5000);
  }
}
initDB();

// ─── Routes ───────────────────────────────────────────────────────────────────

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/about', (req, res) => {
  res.json({
    fullName: 'Phạm Thanh Nhất',
    studentId: '2251220121',
    className: '22CT3',
    university: 'Đại học Kiến trúc Đà Nẵng',
    major: 'Công Nghệ Thông Tin'
  });
});

app.get('/api/students', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students ORDER BY created_at ASC');
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const { fullName, email, phone = '', className = '' } = req.body;
    if (!fullName || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO students (fullName, email, phone, className) VALUES (?, ?, ?, ?)',
      [fullName, email, phone, className]
    );
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 ${APP_NAME} is running on port ${PORT}`));
