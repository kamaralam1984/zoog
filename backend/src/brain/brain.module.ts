import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { BrainService } from './brain.service';
import { BrainController } from './brain.controller';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'news' },
      { name: 'indexer' },
      { name: 'search' },
    ),
  ],
  providers: [BrainService],
  controllers: [BrainController],
  exports: [BrainService],
})
export class BrainModule {}
