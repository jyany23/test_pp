// src/matches/dto/update-score.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class UpdateScoreDto {
  @ApiProperty({ description: '세트 번호' })
  @IsNumber()
  setNumber: number;

  @ApiProperty({ description: '내 점수' })
  @IsNumber()
  myScore: number;

  @ApiProperty({ description: '상대 점수' })
  @IsNumber()
  opponentScore: number;
}