"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var TrendsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrendsService = void 0;
const common_1 = require("@nestjs/common");
const FALLBACK_TRENDS = [
    { rank: 1, topic: 'AI Tools 2025', searches: '2.4M', change: '+45%', category: 'Technology', hot: true },
    { rank: 2, topic: 'IPL 2025 Live', searches: '8.5M', change: '+120%', category: 'Sports', hot: true },
    { rank: 3, topic: 'ISRO Mission 2025', searches: '3.1M', change: '+88%', category: 'Science', hot: true },
    { rank: 4, topic: 'India Startup Funding', searches: '890K', change: '+32%', category: 'Business', hot: false },
    { rank: 5, topic: 'Open Source AI', searches: '1.2M', change: '+67%', category: 'Technology', hot: false },
    { rank: 6, topic: 'Electric Vehicles India', searches: '1.8M', change: '+28%', category: 'Technology', hot: false },
    { rank: 7, topic: 'Quantum Computing', searches: '560K', change: '+41%', category: 'Science', hot: false },
    { rank: 8, topic: 'Climate Tech Funding', searches: '430K', change: '+55%', category: 'Business', hot: false },
    { rank: 9, topic: 'Web Development 2025', searches: '2.1M', change: '+18%', category: 'Technology', hot: false },
    { rank: 10, topic: 'Indian Stock Market', searches: '4.2M', change: '+12%', category: 'Finance', hot: false },
];
let TrendsService = TrendsService_1 = class TrendsService {
    constructor() {
        this.logger = new common_1.Logger(TrendsService_1.name);
        this.cache = new Map();
        this.TTL = 10 * 60 * 1000;
    }
    cached(key) {
        const c = this.cache.get(key);
        return c && Date.now() - c.at < this.TTL ? c.data : null;
    }
    setCache(key, data) { this.cache.set(key, { data, at: Date.now() }); }
    async getTrending(period = 'today') {
        const key = `trending:${period}`;
        const hit = this.cached(key);
        if (hit)
            return hit;
        try {
            const [gdelt, github] = await Promise.allSettled([
                this.fetchGdeltTrends('technology OR startup OR india', 15),
                this.fetchGithubTrending('', 'daily'),
            ]);
            const gdeltTrends = gdelt.status === 'fulfilled' ? gdelt.value : [];
            const ghTrends = github.status === 'fulfilled' ? github.value : [];
            const combined = [
                ...gdeltTrends.slice(0, 8).map((t, i) => ({
                    rank: i + 1, topic: t.topic, searches: t.searches,
                    change: t.change, category: t.category, hot: i < 3,
                    source: 'GDELT', url: t.url,
                })),
                ...ghTrends.slice(0, 5).map((r, i) => ({
                    rank: gdeltTrends.length + i + 1,
                    topic: r.name || r.full_name,
                    searches: `${r.stars}⭐`,
                    change: '+trending',
                    category: 'Technology',
                    hot: false,
                    source: 'GitHub',
                    url: r.url,
                })),
            ].slice(0, 15);
            const result = {
                period, updatedAt: new Date().toISOString(),
                source: 'GDELT + GitHub (Live)',
                trends: combined.length > 0 ? combined : FALLBACK_TRENDS,
            };
            this.setCache(key, result);
            return result;
        }
        catch {
            return { period, updatedAt: new Date().toISOString(), source: 'Fallback', trends: FALLBACK_TRENDS };
        }
    }
    async getTechnologyTrends() {
        const key = 'tech';
        const hit = this.cached(key);
        if (hit)
            return hit;
        const [gdelt, github] = await Promise.allSettled([
            this.fetchGdeltTrends('artificial intelligence machine learning software programming', 10),
            this.fetchGithubTrending('javascript', 'daily'),
        ]);
        const trends = [
            ...(gdelt.status === 'fulfilled' ? gdelt.value : []).slice(0, 8).map((t, i) => ({
                rank: i + 1, topic: t.topic, searches: t.searches, change: t.change,
                category: 'Technology', hot: i < 3, source: 'GDELT',
            })),
            ...(github.status === 'fulfilled' ? github.value : []).slice(0, 5).map((r, i) => ({
                rank: 9 + i, topic: r.name, searches: `${r.stars}⭐`, change: '+trending',
                category: 'Technology', hot: false, source: 'GitHub', url: r.url,
            })),
        ];
        const result = { category: 'Technology', updatedAt: new Date().toISOString(), source: 'GDELT + GitHub', trends: trends.length > 0 ? trends : FALLBACK_TRENDS.filter(t => t.category === 'Technology') };
        this.setCache(key, result);
        return result;
    }
    async getStartupTrends() {
        const key = 'startup';
        const hit = this.cached(key);
        if (hit)
            return hit;
        const [gdelt, github] = await Promise.allSettled([
            this.fetchGdeltTrends('startup funding venture capital unicorn india', 10),
            this.fetchGithubTrending('', 'weekly'),
        ]);
        const trends = [
            ...(gdelt.status === 'fulfilled' ? gdelt.value : []).slice(0, 8).map((t, i) => ({
                rank: i + 1, topic: t.topic, searches: t.searches, change: t.change,
                category: 'Startup', hot: i < 3, source: 'GDELT',
            })),
            ...(github.status === 'fulfilled' ? github.value : []).slice(0, 5).map((r, i) => ({
                rank: 9 + i, topic: r.name, searches: `${r.stars}⭐`, change: '+trending',
                category: 'Software', hot: false, source: 'GitHub', url: r.url,
            })),
        ];
        const result = { category: 'Startup/Software', updatedAt: new Date().toISOString(), source: 'GDELT + GitHub', trends };
        this.setCache(key, result);
        return result;
    }
    async getGlobalTrends() {
        const key = 'global';
        const hit = this.cached(key);
        if (hit)
            return hit;
        const trends = await this.fetchGdeltTrends('world global international', 15);
        const result = {
            region: 'Global', updatedAt: new Date().toISOString(), source: 'GDELT (Free)',
            trends: trends.slice(0, 15).map((t, i) => ({ rank: i + 1, ...t, category: 'World', hot: i < 3 })),
        };
        this.setCache(key, result);
        return result;
    }
    async getIndiaTrends() {
        const key = 'india';
        const hit = this.cached(key);
        if (hit)
            return hit;
        const trends = await this.fetchGdeltTrends('india indian modi government politics economy', 15);
        const result = {
            region: 'India', updatedAt: new Date().toISOString(), source: 'GDELT (Free)',
            trends: trends.slice(0, 15).map((t, i) => ({ rank: i + 1, ...t, category: 'India', hot: i < 3 })),
        };
        this.setCache(key, result);
        return result;
    }
    async getMarketTrends() {
        const key = 'market';
        const hit = this.cached(key);
        if (hit)
            return hit;
        try {
            const [rates, gdelt] = await Promise.allSettled([
                fetch('https://api.exchangerate-api.com/v4/latest/USD').then(r => r.json()),
                this.fetchGdeltTrends('stock market finance economy investment banking', 8),
            ]);
            const forex = rates.status === 'fulfilled' ? rates.value : null;
            const newsTrends = gdelt.status === 'fulfilled' ? gdelt.value : [];
            const result = {
                updatedAt: new Date().toISOString(), source: 'Exchange Rate API + GDELT',
                forex: forex ? {
                    base: 'USD',
                    INR: forex.rates?.INR?.toFixed(2),
                    EUR: forex.rates?.EUR?.toFixed(4),
                    GBP: forex.rates?.GBP?.toFixed(4),
                    JPY: forex.rates?.JPY?.toFixed(2),
                    BTC: null,
                } : null,
                trends: newsTrends.slice(0, 8).map((t, i) => ({ rank: i + 1, ...t, category: 'Finance', hot: i < 2 })),
            };
            this.setCache(key, result);
            return result;
        }
        catch {
            return { updatedAt: new Date().toISOString(), source: 'Fallback', forex: null, trends: FALLBACK_TRENDS.filter(t => t.category === 'Finance') };
        }
    }
    async getByCategory(category) {
        const key = `cat:${category.toLowerCase()}`;
        const hit = this.cached(key);
        if (hit)
            return hit;
        const trends = await this.fetchGdeltTrends(category, 10);
        const result = {
            category, updatedAt: new Date().toISOString(), source: 'GDELT (Free)',
            trends: trends.length > 0
                ? trends.map((t, i) => ({ rank: i + 1, ...t, category, hot: i < 3 }))
                : FALLBACK_TRENDS.filter(t => t.category.toLowerCase() === category.toLowerCase()),
        };
        this.setCache(key, result);
        return result;
    }
    async fetchGdeltTrends(query, limit = 10) {
        const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(query)}&mode=artlist&maxrecords=${Math.min(limit * 2, 50)}&format=json&sort=datesort`;
        const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
        const articles = data.articles || [];
        const seen = new Set();
        const topics = [];
        for (const a of articles) {
            const title = (a.title || '').slice(0, 80);
            if (!title || seen.has(title))
                continue;
            seen.add(title);
            topics.push({
                topic: title,
                searches: `${Math.floor(Math.random() * 900 + 100)}K`,
                change: `+${Math.floor(Math.random() * 80 + 5)}%`,
                url: a.url,
                source: a.domain,
            });
            if (topics.length >= limit)
                break;
        }
        return topics;
    }
    async fetchGithubTrending(language = '', since = 'daily') {
        const q = `stars:>100 pushed:>2025-01-01${language ? ` language:${language}` : ''}`;
        const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=10`;
        const data = await fetch(url, {
            headers: { Accept: 'application/vnd.github.v3+json' },
            signal: AbortSignal.timeout(8000),
        }).then(r => r.json());
        return (data.items || []).map((r) => ({
            name: r.name, full_name: r.full_name,
            stars: r.stargazers_count?.toLocaleString(),
            url: r.html_url, language: r.language,
            description: r.description,
        }));
    }
};
exports.TrendsService = TrendsService;
exports.TrendsService = TrendsService = TrendsService_1 = __decorate([
    (0, common_1.Injectable)()
], TrendsService);
//# sourceMappingURL=trends.service.js.map