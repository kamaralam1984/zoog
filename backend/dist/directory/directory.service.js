"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var DirectoryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DirectoryService = void 0;
const common_1 = require("@nestjs/common");
let DirectoryService = DirectoryService_1 = class DirectoryService {
    constructor() {
        this.logger = new common_1.Logger(DirectoryService_1.name);
        this.BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
    }
    async search(query, type = 'all', page = 1, limit = 10) {
        switch (type) {
            case 'companies': return this.searchCompanies(query, page, limit);
            case 'startups': return this.searchStartups(query, page, limit);
            case 'software': return this.searchSoftware(query, page, limit);
            case 'creators': return this.searchCreators(query, page);
            case 'agencies': return this.searchAgencies(query, page);
            case 'brands': return this.searchBrands(query, page);
            case 'products': return this.searchProducts(query, page);
            case 'marketplace': return this.searchMarketplace(query, page);
            case 'knowledge': return this.searchKnowledge(query, page);
            case 'all':
            default: return this.searchAll(query, page);
        }
    }
    async searchCompanies(q, page, limit) {
        const data = await fetch(`${this.BASE}/business/search?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`).then(r => r.json()).catch(() => ({ data: [] }));
        return { type: 'companies', total: data.total || 0, items: (data.data || []).map((b) => ({ ...b, _type: 'company', icon: '🏢' })) };
    }
    async searchStartups(q, page, limit) {
        const data = await fetch(`${this.BASE}/startups/search?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`).then(r => r.json()).catch(() => ({ data: [] }));
        return { type: 'startups', total: data.total || 0, items: (data.data || []).map((s) => ({ ...s, _type: 'startup', icon: '🚀' })) };
    }
    async searchSoftware(q, page, limit) {
        const data = await fetch(`${this.BASE}/software/search?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`).then(r => r.json()).catch(() => ({ data: [] }));
        return { type: 'software', total: data.total || 0, items: (data.data || []).map((s) => ({ ...s, _type: 'software', icon: '💻' })) };
    }
    async searchCreators(q, page) {
        const data = await fetch(`${this.BASE}/discovery/creators?q=${encodeURIComponent(q)}&page=${page}`).then(r => r.json()).catch(() => ({ creators: [] }));
        return { type: 'creators', total: data.total || 0, items: (data.creators || []).map((c) => ({ name: c.name || c.login, description: c.bio, website: c.url, location: c.location, _type: 'creator', icon: '🎨' })) };
    }
    async searchAgencies(q, page) {
        const data = await fetch(`${this.BASE}/discovery/agencies?q=${encodeURIComponent(q)}&page=${page}`).then(r => r.json()).catch(() => ({ agencies: [] }));
        return { type: 'agencies', total: data.agencies?.length || 0, items: (data.agencies || []).map((a) => ({ name: a.name, description: a.description, website: a.url, _type: 'agency', icon: '🏪' })) };
    }
    async searchBrands(q, page) {
        const data = await fetch(`${this.BASE}/discovery/brands?q=${encodeURIComponent(q)}&page=${page}`).then(r => r.json()).catch(() => ({ brands: [] }));
        return { type: 'brands', total: data.brands?.length || 0, items: (data.brands || []).map((b) => ({ name: b.name, description: b.description, website: b.url, _type: 'brand', icon: '🏷️' })) };
    }
    async searchProducts(q, page) {
        const data = await fetch(`${this.BASE}/discovery/products?q=${encodeURIComponent(q)}&page=${page}`).then(r => r.json()).catch(() => ({ products: [] }));
        return { type: 'products', total: data.total || 0, items: (data.products || []).map((p) => ({ name: p.name, description: p.brand, website: p.url, image: p.image, _type: 'product', icon: '📦' })) };
    }
    async searchMarketplace(q, page) {
        const data = await fetch(`${this.BASE}/discovery/marketplace?q=${encodeURIComponent(q)}&page=${page}`).then(r => r.json()).catch(() => ({ items: [] }));
        return { type: 'marketplace', total: data.items?.length || 0, items: (data.items || []).map((m) => ({ name: m.name, description: m.description, website: m.url, _type: 'marketplace', icon: '🛒' })) };
    }
    async searchKnowledge(q, page) {
        const data = await fetch(`${this.BASE}/knowledge/search?q=${encodeURIComponent(q)}`).then(r => r.json()).catch(() => ({ results: [] }));
        return { type: 'knowledge', total: data.results?.length || 0, items: (data.results || []).map((k) => ({ name: k.title, description: k.excerpt || k.description, website: k.url, _type: 'knowledge', icon: '📚' })) };
    }
    async searchAll(q, page) {
        const results = await Promise.allSettled([
            this.searchCompanies(q, page, 3),
            this.searchStartups(q, page, 3),
            this.searchSoftware(q, page, 3),
            this.searchCreators(q, page),
            this.searchBrands(q, page),
            this.searchKnowledge(q, page),
        ]);
        const all = results
            .filter(r => r.status === 'fulfilled')
            .flatMap(r => r.value.items || []);
        return { type: 'all', total: all.length, items: all.slice(0, 20) };
    }
    async getStats() {
        const [biz, start, soft] = await Promise.allSettled([
            fetch(`${this.BASE}/business?limit=1`).then(r => r.json()),
            fetch(`${this.BASE}/startups?limit=1`).then(r => r.json()),
            fetch(`${this.BASE}/software?limit=1`).then(r => r.json()),
        ]);
        return {
            companies: biz.value?.total || 20,
            startups: start.value?.total || 20,
            software: soft.value?.total || 20,
            categories: 10,
            totalEntries: 80,
        };
    }
};
exports.DirectoryService = DirectoryService;
exports.DirectoryService = DirectoryService = DirectoryService_1 = __decorate([
    (0, common_1.Injectable)()
], DirectoryService);
//# sourceMappingURL=directory.service.js.map