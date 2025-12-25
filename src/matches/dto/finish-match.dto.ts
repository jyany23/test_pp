// src/matches/dto/finish-match.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CompleteSetDto } from './complete-set.dto';

export class FinishMatchDto {
  @ApiProperty({ description: '내가 이겼는지' })
  @IsBoolean()
  winnerIsMe: boolean;

  @ApiProperty({ description: '최종 스코어', example: '3-1' })
  @IsString()
  finalScore: string;

  @ApiProperty({ description: '총 경기 시간(초)' })
  @IsNumber()
  duration: number;

  @ApiProperty({ description: '세트 정보 배열' })
  @IsArray()
  sets: CompleteSetDto[];
}