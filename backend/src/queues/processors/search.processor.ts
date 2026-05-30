import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';

@Processor('search')
export class SearchProcessor {
  private readonly logger = new Logger(SearchProcessor.name);

  @Process('index')
  async handleIndex(job: Job) {
    this.logger.log(`Indexing document: ${job.data.url}`);
    // TODO: crawl + index job.data.url into OpenSearch
  }

  @Process('suggest')
  async handleSuggest(job: Job) {
    this.logger.log(`Building suggestions for: ${job.data.query}`);
  }
}
