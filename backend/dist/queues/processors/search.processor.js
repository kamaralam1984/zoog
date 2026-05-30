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
var SearchProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const common_1 = require("@nestjs/common");
let SearchProcessor = SearchProcessor_1 = class SearchProcessor {
    constructor() {
        this.logger = new common_1.Logger(SearchProcessor_1.name);
    }
    async handleIndex(job) {
        this.logger.log(`Indexing document: ${job.data.url}`);
    }
    async handleSuggest(job) {
        this.logger.log(`Building suggestions for: ${job.data.query}`);
    }
};
exports.SearchProcessor = SearchProcessor;
__decorate([
    (0, bull_1.Process)('index'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SearchProcessor.prototype, "handleIndex", null);
__decorate([
    (0, bull_1.Process)('suggest'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SearchProcessor.prototype, "handleSuggest", null);
exports.SearchProcessor = SearchProcessor = SearchProcessor_1 = __decorate([
    (0, bull_1.Processor)('search')
], SearchProcessor);
//# sourceMappingURL=search.processor.js.map