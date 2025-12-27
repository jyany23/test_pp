import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MatchesModule } from './matches/matches.module';
import { User } from './entities/user.entity';
import { Match } from './entities/match.entity';
import { MatchSet } from './entities/match-set.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_DATABASE || 'pingpong',
      entities: [User, Match, MatchSet],
      synchronize: true,
      logging: true,
    }),
    MatchesModule,  // ← 여기 추가!
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}