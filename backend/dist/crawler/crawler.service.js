"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var CrawlerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrawlerService = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const cheerio = require("cheerio");
const opensearch_service_1 = require("../opensearch/opensearch.service");
const SEED_URLS = [
    'https://en.wikipedia.org/wiki/Artificial_intelligence',
    'https://en.wikipedia.org/wiki/India',
    'https://en.wikipedia.org/wiki/Startup_ecosystem',
    'https://en.wikipedia.org/wiki/Open_source_software',
    'https://en.wikipedia.org/wiki/Machine_learning',
    'https://techcrunch.com',
    'https://news.ycombinator.com',
];
let CrawlerService = CrawlerService_1 = class CrawlerService {
    constructor(opensearch, indexerQueue) {
        this.opensearch = opensearch;
        this.indexerQueue = indexerQueue;
        this.logger = new common_1.Logger(CrawlerService_1.name);
        this.indexed = 0;
        this.failed = 0;
        this.crawling = false;
    }
    async onModuleInit() {
        setTimeout(() => this.seedInitialUrls(), 10_000);
    }
    async seedInitialUrls() {
        if (!this.opensearch.isConnected())
            return;
        this.logger.log('Seeding initial URLs for crawling...');
        for (const url of SEED_URLS) {
            await this.indexerQueue.add('crawl', { url }, { attempts: 2, backoff: 5000 });
        }
    }
    async crawlAndIndex(url) {
        const domain = new URL(url).hostname;
        try {
            const res = await fetch(url, {
                signal: AbortSignal.timeout(10_000),
                headers: {
                    'User-Agent': 'Zoogel-Crawler/1.0 (educational; +https://zoogel.com/bot)',
                    'Accept': 'text/html',
                },
            });
            if (!res.ok)
                throw new Error(`HTTP ${res.status}`);
            const contentType = res.headers.get('content-type') || '';
            if (!contentType.includes('text/html'))
                throw new Error('Not HTML');
            const html = await res.text();
            const $ = cheerio.load(html);
            const title = $('title').text().trim() ||
                $('meta[property="og:title"]').attr('content') || url;
            const description = $('meta[name="description"]').attr('content') ||
                $('meta[property="og:description"]').attr('content') ||
                $('p').first().text().slice(0, 300) || '';
            $('script, style, nav, footer, header, aside').remove();
            const text = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 5000);
            const language = $('html').attr('lang')?.slice(0, 2) || 'en';
            const doc = {
                url, title, description: description.slice(0, 500),
                text: text.slice(0, 2000), domain, language,
                crawledAt: new Date().toISOString(),
                status: 'success',
            };
            const docId = Buffer.from(url).toString('base64').slice(0, 40);
            await this.opensearch.indexDocument('zoogel_web', docId, doc);
            this.indexed++;
            this.logger.log(`Indexed [${this.indexed}]: ${title.slice(0, 60)} (${domain})`);
            return doc;
        }
        catch (err) {
            this.failed++;
            this.logger.warn(`Failed to crawl ${url}: ${err.message}`);
            return { url, title: '', description: '', text: '', domain, language: 'en', crawledAt: new Date().toISOString(), status: 'failed', error: err.message };
        }
    }
    async submitUrl(url) {
        await this.indexerQueue.add('crawl', { url }, { attempts: 2, backoff: 5000 });
        return { queued: true, url };
    }
    async submitBulk(urls) {
        const jobs = urls.map(url => ({ name: 'crawl', data: { url }, opts: { attempts: 2 } }));
        await this.indexerQueue.addBulk(jobs);
        return { queued: urls.length, urls };
    }
    getStats() {
        return { indexed: this.indexed, failed: this.failed, crawling: this.crawling, opensearchConnected: this.opensearch.isConnected() };
    }
};
exports.CrawlerService = CrawlerService;
exports.CrawlerService = CrawlerService = CrawlerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, bull_1.InjectQueue)('indexer')),
    __metadata("design:paramtypes", [opensearch_service_1.OpenSearchService, Object])
], CrawlerService);
//# sourceMappingURL=crawler.service.js.map