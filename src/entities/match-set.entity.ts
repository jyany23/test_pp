import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Match } from './match.entity';

@Entity('match_sets')
export class MatchSet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'match_id' })
  matchId: string;

  @ManyToOne(() => Match, match => match.sets, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'match_id' })
  match: Match;

  @Column({ name: 'set_number' })
  setNumber: number;

  @Column({ name: 'my_score' })
  myScore: number;

  @Column({ name: 'opponent_score' })
  opponentScore: number;

  @Column({ name: 'winner_is_me' })
  winnerIsMe: boolean;

  @Column({ name: 'was_deuce', default: false })
  wasDeuce: boolean;

  @Column({ nullable: true })
  duration: number; // 초

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}