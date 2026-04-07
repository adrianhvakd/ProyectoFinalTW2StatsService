import 'reflect-metadata';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('game_history')
export class GameHistory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  roomCode!: string;

  @Column({ type: 'simple-array' })
  playerIds!: string;

  @Column({ type: 'simple-json' })
  players!: { id: string; username: string; won: boolean }[];

  @Column()
  winnerId!: string;

  @Column()
  winnerUsername!: string;

  @Column({ default: 0 })
  maxLevel!: number;

  @CreateDateColumn()
  playedAt!: Date;
}
