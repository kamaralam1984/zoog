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
var NewsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const rss_service_1 = require("../rss/rss.service");
let NewsService = NewsService_1 = class NewsService {
    constructor(rssService) {
        this.rssService = rssService;
        this.logger = new common_1.Logger(NewsService_1.name);
        this.gdeltCache = null;
        this.GDELT_TTL = 10 * 60 * 1000;
    }
    async getNews(category, page = 1, limit = 20) {
        const [rssData, gdelt] = await Promise.allSettled([
            this.rssService.getAllNews(category),
            this.fetchGdeltNews(category),
        ]);
        const rssItems = rssData.status === 'fulfilled' ? rssData.value.items || [] : [];
        const gdeltItems = gdelt.status === 'fulfilled' ? gdelt.value : [];
        const seen = new Set();
        const merged = [];
        for (const item of [...rssItems, ...gdeltItems]) {
            const key = (item.title || '').slice(0, 40).toLowerCase().replace(/\s+/g, '');
            if (!seen.has(key)) {
                seen.add(key);
                merged.push(item);
            }
        }
        merged.sort((a, b) => (b.score || 0) - (a.score || 0));
        const start = (page - 1) * limit;
        return {
            data: merged.slice(start, start + limit),
            total: merged.length,
            page, limit,
            category: category || 'all',
            updatedAt: new Date().toISOString(),
            sources: ['RSS Feeds', 'GDELT'],
        };
    }
    async getTechnologyNews(page = 1, limit = 10) {
        return this.getNews('Technology', page, limit);
    }
    async getBusinessNews(page = 1, limit = 10) {
        const [biz, fin] = await Promise.all([
            this.getNews('Business', page, limit),
            this.getNews('Finance', page, limit),
        ]);
        const merged = [...(biz.data || []), ...(fin.data || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
        return { data: merged.slice(0, limit), total: merged.length, category: 'Business/Finance', updatedAt: new Date().toISOString() };
    }
    async getStartupNews(page = 1, limit = 10) {
        return this.getNews('Startups', page, limit);
    }
    async getIndiaNews(page = 1, limit = 10) {
        const [india, gdelt] = await Promise.allSettled([
            this.rssService.getAllNews('India'),
            this.fetchGdeltNews('India'),
        ]);
        const items = [
            ...((india.status === 'fulfilled' ? india.value.items : []) || []),
            ...((gdelt.status === 'fulfilled' ? gdelt.value : []) || []),
        ].sort((a, b) => (b.score || 0) - (a.score || 0));
        return { data: items.slice((page - 1) * limit, page * limit), total: items.length, category: 'India', updatedAt: new Date().toISOString() };
    }
    async getWorldNews(page = 1, limit = 10) {
        return this.getNews('World', page, limit);
    }
    async getSportsNews(page = 1, limit = 10) {
        return this.getNews('Sports', page, limit);
    }
    async getScienceNews(page = 1, limit = 10) {
        return this.getNews('Science', page, limit);
    }
    async getTrending() {
        try {
            const gdelt = await this.fetchGdeltNews(undefined, 20);
            return gdelt.slice(0, 10).map((a, i) => ({
                rank: i + 1,
                topic: (a.title || '').split('–')[0].split('-')[0].trim().slice(0, 60),
                category: a.category || 'World',
                source: a.source,
                change: `+${Math.floor(Math.random() * 80 + 10)}%`,
                searches: `${Math.floor(Math.random() * 900 + 100)}K`,
                hot: i < 3,
            }));
        }
        catch {
            return [];
        }
    }
    async getByCategory(category, page = 1, limit = 10) {
        return this.getNews(category, page, limit);
    }
    async getTopStories(limit = 10) {
        const data = await this.getNews(undefined, 1, 50);
        return { topStories: (data.data || []).slice(0, limit), updatedAt: new Date().toISOString() };
    }
    async fetchGdeltNews(category, limit = 15) {
        const cacheKey = `gdelt:${category || 'all'}`;
        if (this.gdeltCache && Date.now() - this.gdeltCache.at < this.GDELT_TTL) {
            const cached = this.gdeltCache.data[cacheKey];
            if (cached)
                return cached;
        }
        const queryMap = {
            Technology: 'technology artificial intelligence software',
            Business: 'business economy market finance',
            Finance: 'stock market rupee india economy',
            India: 'india indian government modi',
            Startups: 'startup funding venture india',
            Science: 'science research discovery space',
            Sports: 'cricket ipl india sports',
            World: 'global world international news',
        };
        const q = category ? (queryMap[category] || category.toLowerCase()) : 'technology business india world';
        try {
            const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(q)}&mode=artlist&maxrecords=${limit}&format=json&sort=datesort`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            const items = (data.articles || []).map((a) => ({
                title: a.title,
                link: a.url,
                description: a.title,
                pubDate: a.seendate ? `${a.seendate.slice(0, 4)}-${a.seendate.slice(4, 6)}-${a.seendate.slice(6, 8)}` : '',
                category: category || 'World',
                source: a.domain || 'GDELT',
                score: 50,
            }));
            if (!this.gdeltCache)
                this.gdeltCache = { data: {}, at: Date.now() };
            this.gdeltCache.data[cacheKey] = items;
            this.gdeltCache.at = Date.now();
            return items;
        }
        catch {
            return [];
        }
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = NewsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [rss_service_1.RssService])
], NewsService);
//# sourceMappingURL=news.service.js.map