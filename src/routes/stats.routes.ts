import { Router } from 'express';
import type { Router as ExpressRouter } from 'express';
import { StatsController } from '../controllers/stats.controller';

export class StatsRoutes {
  private router: ExpressRouter = Router();
  private controller = new StatsController();

  constructor() {
    this.router.post('/save', (req, res) => this.controller.saveGame(req, res));
    this.router.get('/history', (req, res) => this.controller.getGameHistory(req, res));
    this.router.get('/history/:playerId', (req, res) => this.controller.getPlayerHistory(req, res));
    this.router.get('/ranking', (req, res) => this.controller.getRanking(req, res));
  }

  getRouter(): ExpressRouter {
    return this.router;
  }
}
