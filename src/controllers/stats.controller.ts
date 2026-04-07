import { Request, Response } from 'express';
import { StatsService } from '../services/stats.service';

export class StatsController {
  private statsService: StatsService;

  constructor() {
    this.statsService = new StatsService();
  }

  async saveGame(req: Request, res: Response) {
    try {
      const { roomCode, playerIds, winnerId, winnerUsername, maxLevel, players } = req.body;
      await this.statsService.saveGame(roomCode, playerIds, winnerId, winnerUsername, maxLevel, players);
      res.status(201).json({ message: 'Game saved' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getGameHistory(req: Request, res: Response) {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const history = await this.statsService.getGameHistory(limit);
      res.json(history);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getPlayerHistory(req: Request, res: Response) {
    try {
      const playerId = String(req.params.playerId);
      const limit = parseInt(req.query.limit as string) || 20;
      const history = await this.statsService.getPlayerHistory(playerId, limit);
      res.json(history);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getRanking(req: Request, res: Response) {
    try {
      const ranking = await this.statsService.getRanking();
      res.json(ranking);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
