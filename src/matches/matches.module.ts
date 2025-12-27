import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatchesService } from './matches.service';
import { MatchesController } from './matches.controller';
import { Match } from '../entities/match.entity';
import { MatchSet } from '../entities/match-set.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Match, MatchSet])],
  providers: [MatchesService],
  controllers: [MatchesController],
})
export class MatchesModule {}
