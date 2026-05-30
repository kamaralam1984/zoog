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
exports.TrendsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const trends_service_1 = require("./trends.service");
let TrendsController = class TrendsController {
    constructor(svc) {
        this.svc = svc;
    }
    getTrending(period = 'today') { return this.svc.getTrending(period); }
    technology() { return this.svc.getTechnologyTrends(); }
    startup() { return this.svc.getStartupTrends(); }
    global() { return this.svc.getGlobalTrends(); }
    india() { return this.svc.getIndiaTrends(); }
    market() { return this.svc.getMarketTrends(); }
    getByCategory(cat) { return this.svc.getByCategory(cat); }
};
exports.TrendsController = TrendsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Trending topics (today/week/month) — GDELT + GitHub' }),
    __param(0, (0, common_1.Query)('period')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "getTrending", null);
__decorate([
    (0, common_1.Get)('technology'),
    (0, swagger_1.ApiOperation)({ summary: 'Live technology trends — GDELT + GitHub repos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "technology", null);
__decorate([
    (0, common_1.Get)('startup'),
    (0, swagger_1.ApiOperation)({ summary: 'Live startup & software trends — GDELT + GitHub' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "startup", null);
__decorate([
    (0, common_1.Get)('global'),
    (0, swagger_1.ApiOperation)({ summary: 'Global trends — GDELT world events' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "global", null);
__decorate([
    (0, common_1.Get)('india'),
    (0, swagger_1.ApiOperation)({ summary: 'India-specific trends — GDELT' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "india", null);
__decorate([
    (0, common_1.Get)('market'),
    (0, swagger_1.ApiOperation)({ summary: 'Market trends — Exchange rates + GDELT finance' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "market", null);
__decorate([
    (0, common_1.Get)('category/:category'),
    (0, swagger_1.ApiOperation)({ summary: 'Trends by custom category — GDELT filter' }),
    __param(0, (0, common_1.Param)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TrendsController.prototype, "getByCategory", null);
exports.TrendsController = TrendsController = __decorate([
    (0, swagger_1.ApiTags)('Trends'),
    (0, common_1.Controller)('trends'),
    __metadata("design:paramtypes", [trends_service_1.TrendsService])
], TrendsController);
//# sourceMappingURL=trends.controller.js.map