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
exports.SearchResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const search_type_1 = require("../types/search.type");
let SearchResolver = class SearchResolver {
    async search(query, type, page, limit) {
        const BASE = `http://localhost:4000/api/v1`;
        const res = await fetch(`${BASE}/search?q=${encodeURIComponent(query)}&type=${type}&page=${page}&limit=${limit}`);
        const data = await res.json();
        return {
            query,
            total: data.total || 0,
            results: (data.results || []).map((r) => ({
                title: r.title || '',
                url: r.url || '',
                description: r.description || r.snippet || '',
                source: r.source || r.domain || '',
                type: r.type || type,
            })),
        };
    }
};
exports.SearchResolver = SearchResolver;
__decorate([
    (0, graphql_1.Query)(() => search_type_1.SearchResponse, { description: 'Universal search across all Zoogel data' }),
    __param(0, (0, graphql_1.Args)('query')),
    __param(1, (0, graphql_1.Args)('type', { defaultValue: 'web' })),
    __param(2, (0, graphql_1.Args)('page', { type: () => graphql_1.Int, defaultValue: 1 })),
    __param(3, (0, graphql_1.Args)('limit', { type: () => graphql_1.Int, defaultValue: 10 })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, Number]),
    __metadata("design:returntype", Promise)
], SearchResolver.prototype, "search", null);
exports.SearchResolver = SearchResolver = __decorate([
    (0, graphql_1.Resolver)()
], SearchResolver);
//# sourceMappingURL=search.resolver.js.map