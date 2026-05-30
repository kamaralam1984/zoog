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
exports.TrendType = exports.BusinessType = exports.SearchResponse = exports.SearchResult = void 0;
const graphql_1 = require("@nestjs/graphql");
let SearchResult = class SearchResult {
};
exports.SearchResult = SearchResult;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], SearchResult.prototype, "title", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], SearchResult.prototype, "url", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], SearchResult.prototype, "description", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], SearchResult.prototype, "source", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], SearchResult.prototype, "type", void 0);
exports.SearchResult = SearchResult = __decorate([
    (0, graphql_1.ObjectType)()
], SearchResult);
let SearchResponse = class SearchResponse {
};
exports.SearchResponse = SearchResponse;
__decorate([
    (0, graphql_1.Field)(() => [SearchResult]),
    __metadata("design:type", Array)
], SearchResponse.prototype, "results", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], SearchResponse.prototype, "total", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], SearchResponse.prototype, "query", void 0);
exports.SearchResponse = SearchResponse = __decorate([
    (0, graphql_1.ObjectType)()
], SearchResponse);
let BusinessType = class BusinessType {
};
exports.BusinessType = BusinessType;
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], BusinessType.prototype, "id", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], BusinessType.prototype, "name", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], BusinessType.prototype, "industry", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], BusinessType.prototype, "location", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], BusinessType.prototype, "description", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], BusinessType.prototype, "website", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], BusinessType.prototype, "rating", void 0);
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int, { nullable: true }),
    __metadata("design:type", Number)
], BusinessType.prototype, "founded", void 0);
exports.BusinessType = BusinessType = __decorate([
    (0, graphql_1.ObjectType)()
], BusinessType);
let TrendType = class TrendType {
};
exports.TrendType = TrendType;
__decorate([
    (0, graphql_1.Field)(() => graphql_1.Int),
    __metadata("design:type", Number)
], TrendType.prototype, "rank", void 0);
__decorate([
    (0, graphql_1.Field)(),
    __metadata("design:type", String)
], TrendType.prototype, "topic", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], TrendType.prototype, "category", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], TrendType.prototype, "searches", void 0);
__decorate([
    (0, graphql_1.Field)({ nullable: true }),
    __metadata("design:type", String)
], TrendType.prototype, "change", void 0);
exports.TrendType = TrendType = __decorate([
    (0, graphql_1.ObjectType)()
], TrendType);
//# sourceMappingURL=search.type.js.map