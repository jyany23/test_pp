// src/matches/matches.controller.ts
import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MatchesService } from './matches.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateScoreDto } from './dto/update-score.dto';
import { CompleteSetDto } from './dto/complete-set.dto';
import { FinishMatchDto } from './dto/finish-match.dto';

@ApiTags('matches')
@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post()
  @ApiOperation({ summary: '경기 생성' })
  @ApiResponse({ status: 201, description: '경기가 생성되었습니다' })
  create(@Body() createMatchDto: CreateMatchDto) {
    // TODO: 실제로는 JWT에서 userId 추출
    const userId = '550e8400-e29b-41d4-a716-446655440000';
    return this.matchesService.create(userId, createMatchDto);
  }

  @Get(':id')
  @ApiOperation({ summary: '경기 조회' })
  findOne(@Param('id') id: string) {
    return this.matchesService.findOne(id);
  }

  @Patch(':id/score')
  @ApiOperation({ summary: '실시간 점수 업데이트' })
  updateScore(
    @Param('id') id: string,
    @Body() updateScoreDto: UpdateScoreDto,
  ) {
    return this.matchesService.updateScore(id, updateScoreDto);
  }

  @Post(':id/sets/complete')
  @ApiOperation({ summary: '세트 완료' })
  completeSet(
    @Param('id') id: string,
    @Body() completeSetDto: CompleteSetDto,
  ) {
    return this.matchesService.completeSet(id, completeSetDto);
  }

  @Patch(':id/finish')
  @ApiOperation({ summary: '경기 완료' })
  finish(
    @Param('id') id: string,
    @Body() finishMatchDto: FinishMatchDto,
  ) {
    return this.matchesService.finish(id, finishMatchDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '경기 포기 (삭제)' })
  abandon(@Param('id') id: string) {
    return this.matchesService.abandon(id);
  }

  @Get('recent')
  @ApiOperation({ summary: '최근 경기 목록' })
  findRecent(@Query('userId') userId: string, @Query('limit') limit?: number) {
    return this.matchesService.findRecent(userId, limit);
  }
}