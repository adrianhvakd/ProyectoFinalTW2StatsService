import { DataSource } from 'typeorm';
import { GameHistory } from '../models/history.model';
import dotenv from 'dotenv';

dotenv.config();

export const StatsDataSource = new DataSource({
  type: 'mongodb',
  url: process.env.MONGODB_URI,
  database: process.env.MONGODB_STATS_DB || 'quickmath_stats',
  synchronize: true,
  logging: false,
  entities: [GameHistory],
});

export const initStatsDatabase = async () => {
  try {
    await StatsDataSource.initialize();
    console.log('📊 Stats Service DB connected');
  } catch (error) {
    console.error('Error connecting to Stats DB:', error);
  }
};
