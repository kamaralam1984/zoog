import { Module } from '@nestjs/common';
import { TrendsService } from './trends.service';
import { TrendsController } from './trends.controller';

@Module({ providers: [TrendsService], controllers: [TrendsController], exports: [TrendsService] })
export class TrendsModule {}
