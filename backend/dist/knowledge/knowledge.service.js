"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var KnowledgeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnowledgeService = void 0;
const common_1 = require("@nestjs/common");
let KnowledgeService = KnowledgeService_1 = class KnowledgeService {
    constructor() {
        this.logger = new common_1.Logger(KnowledgeService_1.name);
        this.WIKI_API = 'https://en.wikipedia.org/api/rest_v1';
        this.WIKIDATA_API = 'https://www.wikidata.org/w/api.php';
    }
    async search(query, limit = 5) {
        try {
            const url = `${this.WIKI_API}/page/search/page?q=${encodeURIComponent(query)}&limit=${limit}`;
            const res = await fetch(url);
            const data = await res.json();
            return {
                query,
                source: 'Wikipedia',
                results: (data.pages || []).map((p) => ({
                    id: p.id,
                    title: p.title,
                    excerpt: p.excerpt,
                    description: p.description,
                    thumbnail: p.thumbnail?.url || null,
                    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
                })),
            };
        }
        catch (e) {
            this.logger.error('Wikipedia search failed', e);
            return { query, source: 'Wikipedia', results: [] };
        }
    }
    async getSummary(title) {
        try {
            const url = `${this.WIKI_API}/page/summary/${encodeURIComponent(title)}`;
            const res = await fetch(url);
            const data = await res.json();
            return {
                title: data.title,
                description: data.description,
                summary: data.extract,
                thumbnail: data.thumbnail?.source || null,
                url: data.content_urls?.desktop?.page || null,
                coordinates: data.coordinates || null,
                source: 'Wikipedia',
            };
        }
        catch (e) {
            return null;
        }
    }
    async getKnowledgePanel(query) {
        const [wikiResult, summary] = await Promise.allSettled([
            this.search(query, 1),
            this.getSummary(query),
        ]);
        const wiki = wikiResult.status === 'fulfilled' ? wikiResult.value : null;
        const sum = summary.status === 'fulfilled' ? summary.value : null;
        return {
            query,
            panel: sum || (wiki?.results?.[0] ? {
                title: wiki.results[0].title,
                description: wiki.results[0].description,
                summary: wiki.results[0].excerpt,
                thumbnail: wiki.results[0].thumbnail,
                url: wiki.results[0].url,
            } : null),
        };
    }
    async getWikidata(query) {
        try {
            const url = `${this.WIKIDATA_API}?action=wbsearchentities&search=${encodeURIComponent(query)}&language=en&format=json&limit=5&origin=*`;
            const res = await fetch(url);
            const data = await res.json();
            return {
                query,
                source: 'Wikidata',
                entities: (data.search || []).map((e) => ({
                    id: e.id,
                    label: e.label,
                    description: e.description,
                    url: e.url,
                })),
            };
        }
        catch (e) {
            return { query, source: 'Wikidata', entities: [] };
        }
    }
};
exports.KnowledgeService = KnowledgeService;
exports.KnowledgeService = KnowledgeService = KnowledgeService_1 = __decorate([
    (0, common_1.Injectable)()
], KnowledgeService);
//# sourceMappingURL=knowledge.service.js.map