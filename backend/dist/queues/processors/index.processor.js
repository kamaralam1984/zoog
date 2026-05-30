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
var IndexProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IndexProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const common_1 = require("@nestjs/common");
const crawler_service_1 = require("../../crawler/crawler.service");
let IndexProcessor = IndexProcessor_1 = class IndexProcessor {
    constructor(crawlerService) {
        this.crawlerService = crawlerService;
        this.logger = new common_1.Logger(IndexProcessor_1.name);
    }
    async handleCrawl(job) {
        this.logger.log(`Crawling: ${job.data.url}`);
        return this.crawlerService.crawlAndIndex(job.data.url);
    }
    async handleReindex(job) {
        this.logger.log(`Reindexing entity: ${job.data.type}:${job.data.id}`);
    }
};
exports.IndexProcessor = IndexProcessor;
__decorate([
    (0, bull_1.Process)('crawl'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IndexProcessor.prototype, "handleCrawl", null);
__decorate([
    (0, bull_1.Process)('reindex'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IndexProcessor.prototype, "handleReindex", null);
exports.IndexProcessor = IndexProcessor = IndexProcessor_1 = __decorate([
    (0, bull_1.Processor)('indexer'),
    __metadata("design:paramtypes", [crawler_service_1.CrawlerService])
], IndexProcessor);
//# sourceMappingURL=index.processor.js.map