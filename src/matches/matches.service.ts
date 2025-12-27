import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Match } from '../entities/match.entity';
import { MatchSet } from '../entities/match-set.entity';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateScoreDto } from './dto/update-score.dto';
import { CompleteSetDto } from './dto/complete-set.dto';
import { FinishMatchDto } from './dto/finish-match.dto';

@Injectable()
export class MatchesService {
  constructor(
    @InjectRepository(Match)
    private matchRepository: Repository<Match>,
    @InjectRepository(MatchSet)
    private matchSetRepository: Repository<MatchSet>,
  ) {}

  async create(userId: string, dto: CreateMatchDto): Promise<Match> {
    const match = this.matchRepository.create({
      userId,
      opponentId: dto.opponentId,
      opponentName: dto.opponentName,
      opponentLevel: dto.opponentLevel,
      totalSets: dto.totalSets,
      firstServe: dto.firstServe,
      myPosition: dto.myPosition,
      handicapPoints: dto.handicapPoints || 0,
      status: 'in_progress',
      currentSet: 1,
      startedAt: new Date(),
    });
    return this.matchRepository.save(match);
  }

  async findOne(id: string): Promise<Match> {
    const match = await this.matchRepository.findOne({
      where: { id },
      relations: ['sets'],
    });
    if (!match) {
      throw new NotFoundException(`Match ${id} not found`);
    }
    return match;
  }

  async updateScore(id: string, dto: UpdateScoreDto): Promise<Match> {
    const match = await this.findOne(id);
    match.currentSet = dto.setNumber;
    return this.matchRepository.save(match);
  }

  async completeSet(id: string, dto: CompleteSetDto): Promise<MatchSet> {
    const match = await this.findOne(id);

    const matchSet = this.matchSetRepository.create({
      matchId: id,
      setNumber: dto.setNumber,
      myScore: dto.myScore,
      opponentScore: dto.opponentScore,
      winnerIsMe: dto.winnerIsMe,
      wasDeuce: dto.wasDeuce || false,
      duration: dto.duration,
    });

    await this.matchSetRepository.save(matchSet);

    if (dto.winnerIsMe) {
      match.mySetWins += 1;
    } else {
      match.opponentSetWins += 1;
    }
    match.currentSet = dto.setNumber + 1;
    await this.matchRepository.save(match);

    return matchSet;
  }

  async finish(id: string, dto: FinishMatchDto): Promise<Match> {
    const match = await this.findOne(id);

    match.status = 'completed';
    match.winnerIsMe = dto.winnerIsMe;
    match.finalScore = dto.finalScore;
    match.duration = dto.duration;
    match.finishedAt = new Date();

    return this.matchRepository.save(match);
  }

  async abandon(id: string): Promise<void> {
    const match = await this.findOne(id);
    await this.matchRepository.remove(match);
  }

  async findRecent(userId: string, limit?: number): Promise<Match[]> {
    return this.matchRepository.find({
      where: { userId },
      relations: ['sets'],
      order: { createdAt: 'DESC' },
      take: limit || 10,
    });
  }
}
