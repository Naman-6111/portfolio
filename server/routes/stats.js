import { Router } from 'express';
import * as store from '../store.js';

const router = Router();

// POST /api/visits — called once per browser session by the React app
router.post('/visits', async (req, res, next) => {
  try {
    const visits = await store.registerVisit();
    res.json({ success: true, data: { visits } });
  } catch (err) { next(err); }
});

// GET /api/stats — visitor count, stored messages/subscribers, storage mode
router.get('/stats', async (req, res, next) => {
  try {
    const data = await store.stats();
    res.json({ success: true, data });
  } catch (err) { next(err); }
});

export default router;
