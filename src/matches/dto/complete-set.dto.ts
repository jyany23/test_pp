import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsBoolean, IsOptional } from 'class-validator';

export class CompleteSetDto {
  @ApiProperty({ description: '세트 번호' })
  @IsNumber()
  setNumber: number;

  @ApiProperty({ description: '내 점수' })
  @IsNumber()
  myScore: number;

  @ApiProperty({ description: '상대 점수' })
  @IsNumber()
  opponentScore: number;

  @ApiProperty({ description: '내가 이겼는지' })
  @IsBoolean()
  winnerIsMe: boolean;

  @ApiProperty({ description: '듀스 여부', required: false })
  @IsOptional()
  @IsBoolean()
  wasDeuce?: boolean;

  @ApiProperty({ description: '세트 시간(초)', required: false })
  @IsOptional()
  @IsNumber()
  duration?: number;
}