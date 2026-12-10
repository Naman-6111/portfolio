import { Router } from 'express';
import bcrypt from 'bcryptjs';
import validator from 'validator';
import { signToken, protect } from '../middleware/auth.js';

const router = Router();

// POST /api/auth/login  { email, password }  ->  { token }
router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!validator.isEmail(email || '') || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }
  const adminEmail = (process.env.ADMIN_EMAIL || 'namanpaota2005@gmail.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const emailOk = email.trim().toLowerCase() === adminEmail;
  const passOk = adminPassword.startsWith('$2')
    ? await bcrypt.compare(password, adminPassword)
    : password === adminPassword;
  if (!emailOk || !passOk) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  const token = signToken({ email: adminEmail, name: 'Naman Garg', role: 'admin' });
  res.json({ success: true, token, user: { email: adminEmail, name: 'Naman Garg' } });
});

// GET /api/auth/me — verify current token
router.get('/me', protect, (req, res) => {
  res.json({ success: true, data: req.user });
});

export default router;
