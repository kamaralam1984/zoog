import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import * as cheerio from 'cheerio';
import { OpenSearchService } from '../opensearch/opensearch.service';

export interface CrawlResult {
  url: string;
  title: string;
  description: string;
  text: string;
  domain: string;
  language: string;
  crawledAt: string;
  status: 'success' | 'failed';
  error?: string;
}

const SEED_URLS = [
  'https://en.wikipedia.org/wiki/Artificial_intelligence',
  'https://en.wikipedia.org/wiki/India',
  'https://en.wikipedia.org/wiki/Startup_ecosystem',
  'https://en.wikipedia.org/wiki/Open_source_software',
  'https://en.wikipedia.org/wiki/Machine_learning',
  'https://techcrunch.com',
  'https://news.ycombinator.com',
];

@Injectable()
export class CrawlerService implements OnModuleInit {
  private readonly logger = new Logger(CrawlerService.name);
  private indexed = 0;
  private failed = 0;
  private crawling = false;

  constructor(
    private opensearch: OpenSearchService,
    @InjectQueue('indexer') private indexerQueue: Queue,
  ) {}

  async onModuleInit() {
    // Seed initial URLs after a short delay
    setTimeout(() => this.seedInitialUrls(), 10_000);
  }

  private async seedInitialUrls() {
    if (!this.opensearch.isConnected()) return;
    this.logger.log('Seeding initial URLs for crawling...');
    for (const url of SEED_URLS) {
      await this.indexerQueue.add('crawl', { url }, { attempts: 2, backoff: 5000 });
    }
  }

  async crawlAndIndex(url: string): Promise<CrawlResult> {
    const domain = new URL(url).hostname;
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(10_000),
        headers: {
          'User-Agent': 'Zoogel-Crawler/1.0 (educational; +https://zoogel.com/bot)',
          'Accept': 'text/html',
        },
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('text/html')) throw new Error('Not HTML');

      const html = await res.text();
      const $ = cheerio.load(html);

      // Extract metadata
      const title = $('title').text().trim() ||
        $('meta[property="og:title"]').attr('content') || url;

      const description =
        $('meta[name="description"]').attr('content') ||
        $('meta[property="og:description"]').attr('content') ||
        $('p').first().text().slice(0, 300) || '';

      // Extract body text (skip nav, footer, scripts)
      $('script, style, nav, footer, header, aside').remove();
      const text = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 5000);

      const language = $('html').attr('lang')?.slice(0, 2) || 'en';

      const doc: CrawlResult = {
        url, title, description: description.slice(0, 500),
        text: text.slice(0, 2000), domain, language,
        crawledAt: new Date().toISOString(),
        status: 'success',
      };

      // Index into OpenSearch
      const docId = Buffer.from(url).toString('base64').slice(0, 40);
      await this.opensearch.indexDocument('zoogel_web', docId, doc);
      this.indexed++;
      this.logger.log(`Indexed [${this.indexed}]: ${title.slice(0, 60)} (${domain})`);
      return doc;

    } catch (err: any) {
      this.failed++;
      this.logger.warn(`Failed to crawl ${url}: ${err.message}`);
      return { url, title: '', description: '', text: '', domain, language: 'en', crawledAt: new Date().toISOString(), status: 'failed', error: err.message };
    }
  }

  async submitUrl(url: string) {
    await this.indexerQueue.add('crawl', { url }, { attempts: 2, backoff: 5000 });
    return { queued: true, url };
  }

  async submitBulk(urls: string[]) {
    const jobs = urls.map(url => ({ name: 'crawl', data: { url }, opts: { attempts: 2 } }));
    await this.indexerQueue.addBulk(jobs);
    return { queued: urls.length, urls };
  }

  getStats() {
    return { indexed: this.indexed, failed: this.failed, crawling: this.crawling, opensearchConnected: this.opensearch.isConnected() };
  }
}
