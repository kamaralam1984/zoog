import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';
import { CrawlerService } from '../../crawler/crawler.service';

@Processor('indexer')
export class IndexProcessor {
  private readonly logger = new Logger(IndexProcessor.name);

  constructor(private crawlerService: CrawlerService) {}

  @Process('crawl')
  async handleCrawl(job: Job<{ url: string }>) {
    this.logger.log(`Crawling: ${job.data.url}`);
    return this.crawlerService.crawlAndIndex(job.data.url);
  }

  @Process('reindex')
  async handleReindex(job: Job<{ type: string; id: string }>) {
    this.logger.log(`Reindexing entity: ${job.data.type}:${job.data.id}`);
  }
}
