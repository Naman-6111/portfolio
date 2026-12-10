import { Router } from 'express';
import * as store from '../store.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const skills = await store.listSkills();
    res.json({ success: true, count: skills.length, data: skills });
  } catch (err) { next(err); }
});

export default router;
