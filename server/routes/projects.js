import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import * as store from '../store.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const projects = await store.listProjects();
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const project = await store.getProject(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) { next(err); }
});

router.post('/', protect, async (req, res, next) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ success: false, message: 'title is required' });
    }
    const project = await store.createProject(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (err) { next(err); }
});

router.put('/:id', protect, async (req, res, next) => {
  try {
    const project = await store.updateProject(req.params.id, req.body);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) { next(err); }
});

router.delete('/:id', protect, async (req, res, next) => {
  try {
    const project = await store.deleteProject(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted', data: project });
  } catch (err) { next(err); }
});

export default router;
