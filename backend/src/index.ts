import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { initDatabase } from './database';
import authRoutes from './routes/auth';
import collectorRoutes from './routes/collector';
import treasuryRoutes from './routes/treasury';
import votesRoutes from './routes/votes';
import announcementsRoutes from './routes/announcements';
import libraryRoutes from './routes/library';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Initialize database
initDatabase();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/collector', collectorRoutes);
app.use('/api/treasury', treasuryRoutes);
app.use('/api/votes', votesRoutes);
app.use('/api/announcements', announcementsRoutes);
app.use('/api/library', libraryRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'Deleg-IT API' });
});

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  const frontendPath = path.join(__dirname, '..', '..', 'frontend', 'dist');
  app.use(express.static(frontendPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Deleg-IT API running on http://localhost:${PORT}`);
});

export default app;
