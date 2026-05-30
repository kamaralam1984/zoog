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
exports.RssController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const rss_service_1 = require("./rss.service");
let RssController = class RssController {
    constructor(svc) {
        this.svc = svc;
    }
    getAll(category) { return this.svc.getAllNews(category); }
    feeds() { return this.svc.getFeedList(); }
};
exports.RssController = RssController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get live news from RSS feeds' }),
    __param(0, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RssController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('feeds'),
    (0, swagger_1.ApiOperation)({ summary: 'List all RSS feed sources' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RssController.prototype, "feeds", null);
exports.RssController = RssController = __decorate([
    (0, swagger_1.ApiTags)('RSS News'),
    (0, common_1.Controller)('rss'),
    __metadata("design:paramtypes", [rss_service_1.RssService])
], RssController);
//# sourceMappingURL=rss.controller.js.map