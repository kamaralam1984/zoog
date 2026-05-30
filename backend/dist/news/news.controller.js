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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const news_service_1 = require("./news.service");
let NewsController = class NewsController {
    constructor(newsService) {
        this.newsService = newsService;
    }
    getNews(category, page = 1, limit = 20) {
        return this.newsService.getNews(category, +page, +limit);
    }
    getTrending() { return this.newsService.getTrending(); }
    topStories(limit = 10) { return this.newsService.getTopStories(+limit); }
    technology(page = 1) { return this.newsService.getTechnologyNews(+page); }
    business(page = 1) { return this.newsService.getBusinessNews(+page); }
    startups(page = 1) { return this.newsService.getStartupNews(+page); }
    india(page = 1) { return this.newsService.getIndiaNews(+page); }
    world(page = 1) { return this.newsService.getWorldNews(+page); }
    sports(page = 1) { return this.newsService.getSportsNews(+page); }
    science(page = 1) { return this.newsService.getScienceNews(+page); }
    getByCategory(cat, page = 1, limit = 10) {
        return this.newsService.getByCategory(cat, +page, +limit);
    }
};
exports.NewsController = NewsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'All news — RSS + GDELT merged + ranked' }),
    __param(0, (0, common_1.Query)('category')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "getNews", null);
__decorate([
    (0, common_1.Get)('trending'),
    (0, swagger_1.ApiOperation)({ summary: 'Trending topics from GDELT' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "getTrending", null);
__decorate([
    (0, common_1.Get)('top'),
    (0, swagger_1.ApiOperation)({ summary: 'Top stories ranked by score' }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "topStories", null);
__decorate([
    (0, common_1.Get)('technology'),
    (0, swagger_1.ApiOperation)({ summary: 'Live technology news' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "technology", null);
__decorate([
    (0, common_1.Get)('business'),
    (0, swagger_1.ApiOperation)({ summary: 'Live business + finance news' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "business", null);
__decorate([
    (0, common_1.Get)('startups'),
    (0, swagger_1.ApiOperation)({ summary: 'Live startup news — YourStory, Inc42' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "startups", null);
__decorate([
    (0, common_1.Get)('india'),
    (0, swagger_1.ApiOperation)({ summary: 'Live India news — BBC, The Hindu, NDTV + GDELT' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "india", null);
__decorate([
    (0, common_1.Get)('world'),
    (0, swagger_1.ApiOperation)({ summary: 'Live world news — BBC, Reuters + GDELT' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "world", null);
__decorate([
    (0, common_1.Get)('sports'),
    (0, swagger_1.ApiOperation)({ summary: 'Live sports news — ESPN Cricinfo, BBC Sports' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "sports", null);
__decorate([
    (0, common_1.Get)('science'),
    (0, swagger_1.ApiOperation)({ summary: 'Live science news — NASA, Science Daily' }),
    __param(0, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "science", null);
__decorate([
    (0, common_1.Get)('category/:category'),
    (0, swagger_1.ApiOperation)({ summary: 'News by category with auto-categorization' }),
    __param(0, (0, common_1.Param)('category')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], NewsController.prototype, "getByCategory", null);
exports.NewsController = NewsController = __decorate([
    (0, swagger_1.ApiTags)('News'),
    (0, common_1.Controller)('news'),
    __metadata("design:paramtypes", [news_service_1.NewsService])
], NewsController);
//# sourceMappingURL=news.controller.js.map