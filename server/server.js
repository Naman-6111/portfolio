import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { connectDB, dbState } from './config/db.js';
import projectsRouter from './routes/projects.js';
import skillsRouter from './routes/skills.js';
import contactRouter from './routes/contact.js';
import statsRouter from './routes/stats.js';
import authRouter from './routes/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));

// API routes
app.get('/api/health', (req, res) => {
  res.json({ success: true, service: 'naman-garg-portfolio-api', storage: dbState.connected ? 'mongodb' : 'memory', uptime: process.uptime() });
});
app.use('/api/projects', projectsRouter);
app.use('/api/skills', skillsRouter);
app.use('/api/auth', authRouter);
app.use('/api', contactRouter);   // POST /api/contact, GET /api/contact (admin), POST /api/subscribe
app.use('/api', statsRouter);     // POST /api/visits, GET /api/stats

// In production, serve the built React app from client/dist
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// 404 + error handler
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'API route not found' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server error' });
});

// Listen immediately; connect to MongoDB in the background (with timeout +
// in-memory fallback) so a missing/slow MongoDB never blocks the API.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
connectDB();
setTimeout(() => {
  console.log(`Storage mode: ${dbState.connected ? 'MongoDB' : 'in-memory fallback (MongoDB connecting in background)'}`);
}, 3000);
