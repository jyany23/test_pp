import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateMatchDto {
  @ApiProperty({ description: '상대방 ID (회원인 경우)', required: false })
  @IsOptional()
  @IsString()
  opponentId?: string;

  @ApiProperty({ description: '상대방 이름 (비회원인 경우)', required: false })
  @IsOptional()
  @IsString()
  opponentName?: string;

  @ApiProperty({ description: '상대방 수준', required: false })
  @IsOptional()
  @IsString()
  opponentLevel?: string;

  @ApiProperty({ description: '총 세트 수', example: 5 })
  @IsNumber()
  totalSets: number;

  @ApiProperty({ description: '첫 서브', example: 'me' })
  @IsString()
  firstServe: string;

  @ApiProperty({ description: '내 위치', example: 'left' })
  @IsString()
  myPosition: string;

  @ApiProperty({ description: '핸디캡 점수', required: false, default: 0 })
  @IsOptional()
  @IsNumber()
  handicapPoints?: number;
}
