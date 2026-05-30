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
exports.AiController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ai_service_1 = require("./ai.service");
let AiController = class AiController {
    constructor(svc) {
        this.svc = svc;
    }
    status() { return { online: true, available: this.svc.isKeyAvailable(), providers: this.svc.getProviders(), assistant: 'Golu' }; }
    analyzeImage(body) {
        return this.svc.analyzeImage(body.imageUrl, body.prompt);
    }
    chat(body) {
        return this.svc.chat(body.messages || [], body.message);
    }
    chatSearch(body) {
        return this.svc.chatSearch(body.query, body.results);
    }
    summarize(body) {
        return this.svc.summarizeNews(body.articles);
    }
    analyzeBusiness(body) {
        return this.svc.analyzeBusiness(body);
    }
    scoreStartup(body) {
        return this.svc.scoreStartup(body);
    }
    seo(body) {
        return this.svc.analyzeSeo(body.url, body.title, body.description, body.content);
    }
    content(body) {
        return this.svc.generateContent(body.type, body.topic, body.tone || 'professional', body.length || 'medium');
    }
    predictTrends(body) {
        return this.svc.predictTrends(body.category, body.currentTrends);
    }
    knowledgeGraph(body) {
        return this.svc.buildKnowledgeGraph(body.text);
    }
    agent(body) {
        return this.svc.runAgent(body.goal, body.context || '');
    }
    translate(body) {
        return this.svc.translate(body.text, body.targetLang, body.sourceLang);
    }
    recommend(body) {
        return this.svc.recommend(body.query, body.type);
    }
    rank(body) {
        return this.svc.rankResults(body.query, body.results);
    }
    personalize(body) {
        return this.svc.analyzePreferences(body.history);
    }
};
exports.AiController = AiController;
__decorate([
    (0, common_1.Get)('status'),
    (0, swagger_1.ApiOperation)({ summary: 'AI service status' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AiController.prototype, "status", null);
__decorate([
    (0, common_1.Post)('image-analysis'),
    (0, swagger_1.ApiOperation)({ summary: 'Analyze image with GPT-4o Vision' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "analyzeImage", null);
__decorate([
    (0, common_1.Post)('chat'),
    (0, swagger_1.ApiOperation)({ summary: 'Chat with Golu AI assistant' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "chat", null);
__decorate([
    (0, common_1.Post)('chat-search'),
    (0, swagger_1.ApiOperation)({ summary: 'AI-powered search synthesis' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "chatSearch", null);
__decorate([
    (0, common_1.Post)('summarize'),
    (0, swagger_1.ApiOperation)({ summary: 'Summarize news articles' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "summarize", null);
__decorate([
    (0, common_1.Post)('analyze/business'),
    (0, swagger_1.ApiOperation)({ summary: 'AI business analysis' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "analyzeBusiness", null);
__decorate([
    (0, common_1.Post)('score/startup'),
    (0, swagger_1.ApiOperation)({ summary: 'AI startup scoring (0-100)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "scoreStartup", null);
__decorate([
    (0, common_1.Post)('seo'),
    (0, swagger_1.ApiOperation)({ summary: 'AI SEO analysis' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "seo", null);
__decorate([
    (0, common_1.Post)('content'),
    (0, swagger_1.ApiOperation)({ summary: 'AI content generator' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "content", null);
__decorate([
    (0, common_1.Post)('predict/trends'),
    (0, swagger_1.ApiOperation)({ summary: 'AI trend predictor' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "predictTrends", null);
__decorate([
    (0, common_1.Post)('knowledge-graph'),
    (0, swagger_1.ApiOperation)({ summary: 'Extract knowledge graph from text' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "knowledgeGraph", null);
__decorate([
    (0, common_1.Post)('agent'),
    (0, swagger_1.ApiOperation)({ summary: 'Run AI agent for a goal' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "agent", null);
__decorate([
    (0, common_1.Post)('translate'),
    (0, swagger_1.ApiOperation)({ summary: 'Real-time translation (MyMemory — free)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "translate", null);
__decorate([
    (0, common_1.Post)('recommend'),
    (0, swagger_1.ApiOperation)({ summary: 'AI recommendation engine' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "recommend", null);
__decorate([
    (0, common_1.Post)('rank'),
    (0, swagger_1.ApiOperation)({ summary: 'AI search ranking' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "rank", null);
__decorate([
    (0, common_1.Post)('personalize'),
    (0, swagger_1.ApiOperation)({ summary: 'Analyze user search preferences' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AiController.prototype, "personalize", null);
exports.AiController = AiController = __decorate([
    (0, swagger_1.ApiTags)('AI — Golu'),
    (0, common_1.Controller)('ai'),
    __metadata("design:paramtypes", [ai_service_1.AiService])
], AiController);
//# sourceMappingURL=ai.controller.js.map