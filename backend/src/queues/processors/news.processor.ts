import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';

@Processor('news')
export class NewsProcessor {
  private readonly logger = new Logger(NewsProcessor.name);

  @Process('fetch-rss')
  async handleFetchRss(job: Job) {
    this.logger.log(`Fetching RSS feed: ${job.data.feedUrl}`);
    // TODO: fetch + parse + store RSS feed
  }

  @Process('categorize')
  async handleCategorize(job: Job) {
    this.logger.log(`Categorizing article: ${job.data.title}`);
  }
}
