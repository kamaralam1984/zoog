import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Startup } from './startup.entity';
import { StartupsService } from './startups.service';
import { StartupsController } from './startups.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Startup])],
  providers: [StartupsService],
  controllers: [StartupsController],
  exports: [StartupsService],
})
export class StartupsModule {}
