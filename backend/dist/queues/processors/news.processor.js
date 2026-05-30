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
var NewsProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const common_1 = require("@nestjs/common");
let NewsProcessor = NewsProcessor_1 = class NewsProcessor {
    constructor() {
        this.logger = new common_1.Logger(NewsProcessor_1.name);
    }
    async handleFetchRss(job) {
        this.logger.log(`Fetching RSS feed: ${job.data.feedUrl}`);
    }
    async handleCategorize(job) {
        this.logger.log(`Categorizing article: ${job.data.title}`);
    }
};
exports.NewsProcessor = NewsProcessor;
__decorate([
    (0, bull_1.Process)('fetch-rss'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NewsProcessor.prototype, "handleFetchRss", null);
__decorate([
    (0, bull_1.Process)('categorize'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NewsProcessor.prototype, "handleCategorize", null);
exports.NewsProcessor = NewsProcessor = NewsProcessor_1 = __decorate([
    (0, bull_1.Processor)('news')
], NewsProcessor);
//# sourceMappingURL=news.processor.js.map