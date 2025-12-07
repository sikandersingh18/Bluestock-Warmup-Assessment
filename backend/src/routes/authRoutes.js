// backend/src/routes/authRoutes.js
import express from 'express';
import bcrypt from 'bcrypt';
import { pool } from '../db.js';
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { email, password, full_name, gender, mobile_no } = req.body;
    // basic validation
    if (!email || !password) return res.status(400).json({ error: 'email & password required' });
    const hashed = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type) VALUES ($1,$2,$3,$4,$5,'e') RETURNING id`,
      [email, hashed, full_name, gender, mobile_no]
    );
    res.json({ success: true, user_id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

export default router;
