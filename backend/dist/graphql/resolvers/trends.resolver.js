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
exports.TrendsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const search_type_1 = require("../types/search.type");
let TrendsResolver = class TrendsResolver {
    async trends(period) {
        const res = await fetch(`http://localhost:4000/api/v1/trends?period=${period}`);
        const data = await res.json();
        return data.trends || [];
    }
};
exports.TrendsResolver = TrendsResolver;
__decorate([
    (0, graphql_1.Query)(() => [search_type_1.TrendType], { description: 'Trending topics by period' }),
    __param(0, (0, graphql_1.Args)('period', { defaultValue: 'today' })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TrendsResolver.prototype, "trends", null);
exports.TrendsResolver = TrendsResolver = __decorate([
    (0, graphql_1.Resolver)()
], TrendsResolver);
//# sourceMappingURL=trends.resolver.js.map