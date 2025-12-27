import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { MatchSet } from './match-set.entity';

@Entity('matches')
export class Match {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // 경기 기록자
  @Column({ name: 'user_id' })
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  // 상대방 (회원 OR 비회원)
  @Column({ name: 'opponent_id', nullable: true })
  opponentId: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'opponent_id' })
  opponent: User;

  @Column({ name: 'opponent_name', length: 50, nullable: true })
  opponentName: string;

  @Column({ name: 'opponent_level', length: 20, nullable: true })
  opponentLevel: string;

  // 경기 설정
  @Column({ name: 'total_sets' })
  totalSets: number;

  @Column({ name: 'first_serve', length: 20 })
  firstServe: string; // 'me', 'opponent'

  @Column({ name: 'my_position', length: 20 })
  myPosition: string; // 'left', 'right'

  @Column({ name: 'handicap_points', default: 0 })
  handicapPoints: number;

  // 경기 상태
  @Column({ length: 20, default: 'in_progress' })
  status: string; // 'in_progress', 'completed'

  @Column({ name: 'current_set', default: 1 })
  currentSet: number;

  // 결과
  @Column({ name: 'winner_is_me', nullable: true })
  winnerIsMe: boolean;

  @Column({ name: 'final_score', length: 10, nullable: true })
  finalScore: string; // "3-1"

  @Column({ name: 'my_set_wins', default: 0 })
  mySetWins: number;

  @Column({ name: 'opponent_set_wins', default: 0 })
  opponentSetWins: number;

  // 시간
  @Column({ name: 'started_at', type: 'timestamp', nullable: true })
  startedAt: Date;

  @Column({ name: 'finished_at', type: 'timestamp', nullable: true })
  finishedAt: Date;

  @Column({ nullable: true })
  duration: number; // 초

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // 관계
  @OneToMany(() => MatchSet, (matchSet: any) => matchSet.match, { cascade: true })
sets: MatchSet[];
}