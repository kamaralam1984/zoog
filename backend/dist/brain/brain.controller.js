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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrainController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const brain_service_1 = require("./brain.service");
let BrainController = class BrainController {
    constructor(svc) {
        this.svc = svc;
    }
    status() { return this.svc.getStatus(); }
    run() { return this.svc.triggerPipeline(); }
    news() { return this.svc.collectNews(); }
    trends() { return this.svc.analyzeTrends(); }
    knowledge() { return this.svc.updateKnowledge(); }
    rankings() { return this.svc.updateRankings(); }
};
exports.BrainController = BrainController;
__decorate([
    (0, common_1.Get)('status'),
    (0, swagger_1.ApiOperation)({ summary: 'Daily Brain status + last report' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BrainController.prototype, "status", null);
__decorate([
    (0, common_1.Post)('run'),
    (0, swagger_1.ApiOperation)({ summary: 'Manually trigger the daily pipeline' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BrainController.prototype, "run", null);
__decorate([
    (0, common_1.Post)('news'),
    (0, swagger_1.ApiOperation)({ summary: 'Run news collection only' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BrainController.prototype, "news", null);
__decorate([
    (0, common_1.Post)('trends'),
    (0, swagger_1.ApiOperation)({ summary: 'Run trend analysis only' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BrainController.prototype, "trends", null);
__decorate([
    (0, common_1.Post)('knowledge'),
    (0, swagger_1.ApiOperation)({ summary: 'Run knowledge updates only' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BrainController.prototype, "knowledge", null);
__decorate([
    (0, common_1.Post)('rankings'),
    (0, swagger_1.ApiOperation)({ summary: 'Recompute rankings' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BrainController.prototype, "rankings", null);
exports.BrainController = BrainController = __decorate([
    (0, swagger_1.ApiTags)('Daily Brain'),
    (0, common_1.Controller)('brain'),
    __metadata("design:paramtypes", [brain_service_1.BrainService])
], BrainController);
//# sourceMappingURL=brain.controller.js.map