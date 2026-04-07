import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initStatsDatabase } from './config/database';
import { StatsRoutes } from './routes/stats.routes';

dotenv.config();

const app = express();
const PORT = process.env.STATS_PORT || 3003;

app.use(cors());
app.use(express.json());

const statsRoutes = new StatsRoutes();
app.use('/api/stats', statsRoutes.getRouter());

app.get('/health', (req, res) => {
  res.json({ service: 'stats', status: 'ok' });
});

const start = async () => {
  await initStatsDatabase();
  app.listen(PORT, () => {
    console.log(`📊 Stats Service running on port ${PORT}`);
  });
};

start();
