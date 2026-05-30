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
exports.BusinessResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const search_type_1 = require("../types/search.type");
let BusinessResolver = class BusinessResolver {
    async businesses(industry, page = 1, limit = 10) {
        const BASE = `http://localhost:4000/api/v1`;
        const params = new URLSearchParams({ page: String(page), limit: String(limit) });
        if (industry)
            params.set('industry', industry);
        const res = await fetch(`${BASE}/business?${params}`);
        const data = await res.json();
        return data.data || [];
    }
    async topBusinesses(limit = 5) {
        const res = await fetch(`http://localhost:4000/api/v1/business/rankings?limit=${limit}`);
        const data = await res.json();
        return Array.isArray(data) ? data : [];
    }
};
exports.BusinessResolver = BusinessResolver;
__decorate([
    (0, graphql_1.Query)(() => [search_type_1.BusinessType], { description: 'List businesses with optional industry filter' }),
    __param(0, (0, graphql_1.Args)('industry', { nullable: true })),
    __param(1, (0, graphql_1.Args)('page', { type: () => graphql_1.Int, defaultValue: 1 })),
    __param(2, (0, graphql_1.Args)('limit', { type: () => graphql_1.Int, defaultValue: 10 })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", Promise)
], BusinessResolver.prototype, "businesses", null);
__decorate([
    (0, graphql_1.Query)(() => [search_type_1.BusinessType], { description: 'Top businesses by rating' }),
    __param(0, (0, graphql_1.Args)('limit', { type: () => graphql_1.Int, defaultValue: 5 })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BusinessResolver.prototype, "topBusinesses", null);
exports.BusinessResolver = BusinessResolver = __decorate([
    (0, graphql_1.Resolver)()
], BusinessResolver);
//# sourceMappingURL=business.resolver.js.map