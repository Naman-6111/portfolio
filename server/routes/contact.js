import { Router } from 'express';
import validator from 'validator';
import { protect } from '../middleware/auth.js';
import * as store from '../store.js';

const router = Router();

function fail(res, status, message) {
  return res.status(status).json({ success: false, message });
}

// POST /api/contact — save a message from the portfolio contact form
router.post('/contact', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body || {};
    if (!name?.trim() || !subject?.trim() || !message?.trim()) {
      return fail(res, 400, 'Name, subject and message are required');
    }
    if (!validator.isEmail(email || '')) return fail(res, 400, 'Please provide a valid email');
    if (message.length > 5000) return fail(res, 400, 'Message is too long (max 5000 characters)');
    const saved = await store.createMessage({
      name: name.trim(), email: email.trim().toLowerCase(), subject: subject.trim(), message: message.trim(),
    });
    res.status(201).json({ success: true, message: 'Message sent — Naman Garg will reply soon', data: saved });
  } catch (err) { next(err); }
});

// GET /api/contact — admin only: list received messages
router.get('/contact', protect, async (req, res, next) => {
  try {
    const messages = await store.listMessages();
    res.json({ success: true, count: messages.length, data: messages });
  } catch (err) { next(err); }
});

// POST /api/subscribe — newsletter signup from the footer
router.post('/subscribe', async (req, res, next) => {
  try {
    const { email } = req.body || {};
    if (!validator.isEmail(email || '')) return fail(res, 400, 'Please provide a valid email');
    await store.subscribe(email.trim());
    res.status(201).json({ success: true, message: 'Subscribed — thanks for following Naman Garg' });
  } catch (err) { next(err); }
});

export default router;
