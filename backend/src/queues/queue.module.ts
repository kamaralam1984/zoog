import { Module, forwardRef } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SearchProcessor } from './processors/search.processor';
import { NewsProcessor } from './processors/news.processor';
import { EmailProcessor } from './processors/email.processor';
import { IndexProcessor } from './processors/index.processor';
import { CrawlerModule } from '../crawler/crawler.module';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        redis: {
          host: config.get('REDIS_HOST', 'localhost'),
          port: config.get<number>('REDIS_PORT', 6390),
          password: config.get('REDIS_PASSWORD', 'zoogel@redis2025'),
        },
      }),
    }),
    BullModule.registerQueue(
      { name: 'search' },
      { name: 'news' },
      { name: 'email' },
      { name: 'indexer' },
    ),
    forwardRef(() => CrawlerModule),
  ],
  providers: [SearchProcessor, NewsProcessor, EmailProcessor, IndexProcessor],
  exports: [BullModule],
})
export class QueuesModule {}
