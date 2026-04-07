import { GameHistory } from '../models/history.model';
import { StatsDataSource } from '../config/database';

export class StatsService {
  private historyRepo = StatsDataSource.getRepository(GameHistory);

  async saveGame(
    roomCode: string, 
    playerIds: string[], 
    winnerId: string, 
    winnerUsername: string, 
    maxLevel: number,
    players?: { id: string; username: string; won: boolean }[]
  ) {
    const playerData = players || playerIds.map((id, index) => ({
      id,
      username: `Player${index + 1}`,
      won: id === winnerId,
    }));
    
    const history = this.historyRepo.create({
      roomCode,
      playerIds: playerIds.join(','),
      players: playerData,
      winnerId,
      winnerUsername,
      maxLevel,
    });
    await this.historyRepo.save(history);
  }

  async getGameHistory(limit: number = 20) {
    return this.historyRepo.find({
      order: { playedAt: 'DESC' },
      take: limit,
    });
  }

  async getPlayerHistory(playerId: string, limit: number = 20) {
    try {
      const allHistory = await this.historyRepo.find({
        order: { playedAt: 'DESC' },
        take: 100,
      });
      return allHistory
        .filter(game => game.playerIds && game.playerIds.includes(playerId))
        .slice(0, limit);
    } catch (error) {
      console.error('Error getting player history:', error);
      return [];
    }
  }

  async getRanking() {
    const history = await this.historyRepo.find();
    
    const stats: Record<string, { username: string; wins: number; games: number }> = {};
    
    for (const game of history) {
      if (game.players && Array.isArray(game.players)) {
        for (const player of game.players) {
          if (!stats[player.id]) {
            stats[player.id] = { username: player.username, wins: 0, games: 0 };
          }
          stats[player.id].games++;
          if (player.won) {
            stats[player.id].wins++;
          }
        }
      }
    }

    return Object.entries(stats)
      .map(([id, data]) => ({ playerId: id, ...data }))
      .sort((a, b) => b.wins - a.wins)
      .slice(0, 10);
  }
}
