"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RssService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RssService = void 0;
const common_1 = require("@nestjs/common");
const RSS_FEEDS = [
    { name: 'TechCrunch', url: 'https://feeds.feedburner.com/TechCrunch/', category: 'Technology', credibility: 9 },
    { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', category: 'Technology', credibility: 8 },
    { name: 'Hacker News', url: 'https://hnrss.org/frontpage', category: 'Technology', credibility: 8 },
    { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index', category: 'Technology', credibility: 9 },
    { name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', category: 'World', credibility: 10 },
    { name: 'BBC India', url: 'https://feeds.bbci.co.uk/news/world/asia/india/rss.xml', category: 'India', credibility: 10 },
    { name: 'The Hindu', url: 'https://www.thehindu.com/news/national/feeder/default.rss', category: 'India', credibility: 9 },
    { name: 'NDTV India', url: 'https://feeds.feedburner.com/ndtvnews-india-news', category: 'India', credibility: 8 },
    { name: 'Reuters Business', url: 'https://feeds.reuters.com/reuters/businessNews', category: 'Business', credibility: 10 },
    { name: 'Economic Times', url: 'https://economictimes.indiatimes.com/rssfeedsdefault.cms', category: 'Finance', credibility: 9 },
    { name: 'Moneycontrol', url: 'https://www.moneycontrol.com/rss/MCtopnews.xml', category: 'Finance', credibility: 8 },
    { name: 'YourStory', url: 'https://yourstory.com/feed', category: 'Startups', credibility: 8 },
    { name: 'Inc42', url: 'https://inc42.com/feed/', category: 'Startups', credibility: 8 },
    { name: 'NASA', url: 'https://www.nasa.gov/rss/dyn/breaking_news.rss', category: 'Science', credibility: 10 },
    { name: 'Science Daily', url: 'https://www.sciencedaily.com/rss/all.xml', category: 'Science', credibility: 9 },
    { name: 'ESPN Cricinfo', url: 'https://www.espncricinfo.com/rss/content/story/feeds/0.xml', category: 'Sports', credibility: 8 },
    { name: 'BBC Sports', url: 'https://feeds.bbci.co.uk/sport/rss.xml', category: 'Sports', credibility: 9 },
];
const CATEGORY_KEYWORDS = {
    Technology: ['ai', 'artificial intelligence', 'software', 'tech', 'google', 'apple', 'microsoft', 'openai', 'android', 'ios', 'startup tech', 'developer', 'cloud', 'cybersecurity', 'chip', 'semiconductor'],
    Business: ['market', 'revenue', 'profit', 'ipo', 'funding', 'acquisition', 'merger', 'economy', 'gdp', 'trade', 'investment', 'wall street', 'nasdaq', 'sensex', 'nifty'],
    Finance: ['rupee', 'dollar', 'stock', 'share', 'mutual fund', 'rbi', 'sebi', 'budget', 'tax', 'inflation', 'interest rate', 'crypto', 'bitcoin'],
    India: ['india', 'indian', 'modi', 'delhi', 'mumbai', 'bengaluru', 'bangalore', 'chennai', 'hyderabad', 'gujarat', 'rajasthan', 'parliament', 'bjp', 'congress'],
    Startups: ['startup', 'unicorn', 'series a', 'series b', 'venture capital', 'funding round', 'seed', 'incubator', 'accelerator', 'entrepreneur', 'founder'],
    Science: ['nasa', 'space', 'isro', 'research', 'study', 'discover', 'climate', 'environment', 'biology', 'chemistry', 'physics', 'vaccine', 'health'],
    Sports: ['cricket', 'football', 'ipl', 'bcci', 'virat', 'rohit', 'fifa', 'olympics', 'tennis', 'chess', 'kabaddi', 'hockey'],
    World: ['ukraine', 'russia', 'china', 'usa', 'europe', 'united nations', 'global', 'international', 'war', 'conflict', 'election', 'president', 'prime minister'],
};
function autoCategory(title, desc, defaultCat) {
    const text = `${title} ${desc}`.toLowerCase();
    for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
        if (keywords.some(kw => text.includes(kw)))
            return cat;
    }
    return defaultCat;
}
function rankScore(item, credibility) {
    const age = (Date.now() - new Date(item.pubDate || 0).getTime()) / (1000 * 3600);
    const recencyScore = Math.max(0, 100 - age * 2);
    return recencyScore * 0.6 + credibility * 4;
}
let RssService = RssService_1 = class RssService {
    constructor() {
        this.logger = new common_1.Logger(RssService_1.name);
        this.cache = new Map();
        this.TTL = 8 * 60 * 1000;
    }
    async fetchFeed(feedUrl, feedName, category, credibility = 8) {
        try {
            const res = await fetch(feedUrl, { signal: AbortSignal.timeout(6000) });
            const xml = await res.text();
            const items = this.parseRss(xml, feedName, category, credibility);
            return items;
        }
        catch {
            this.logger.warn(`RSS fetch failed: ${feedName}`);
            return [];
        }
    }
    parseRss(xml, source, defaultCategory, credibility = 8) {
        const items = [];
        const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/g);
        for (const match of itemMatches) {
            const content = match[1];
            const title = this.extractTag(content, 'title');
            const link = this.extractTag(content, 'link');
            const description = this.extractTag(content, 'description').replace(/<[^>]+>/g, '').slice(0, 250);
            const pubDate = this.extractTag(content, 'pubDate');
            if (!title || !link)
                continue;
            const category = autoCategory(title, description, defaultCategory);
            const item = { title, link, description, pubDate, category, source };
            item.score = rankScore(item, credibility);
            items.push(item);
        }
        return items.slice(0, 12);
    }
    extractTag(xml, tag) {
        const match = xml.match(new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?(.*?)(?:\\]\\]>)?<\\/${tag}>`, 's'));
        return match?.[1]?.trim() || '';
    }
    async getAllNews(category) {
        const cacheKey = `rss:${category || 'all'}`;
        const hit = this.cache.get(cacheKey);
        if (hit && Date.now() - hit.at < this.TTL)
            return hit.data;
        const feeds = category
            ? RSS_FEEDS.filter(f => f.category.toLowerCase() === category.toLowerCase() || autoCategory('', '', f.category) === category)
            : RSS_FEEDS;
        const results = await Promise.allSettled(feeds.map(f => this.fetchFeed(f.url, f.name, f.category, f.credibility)));
        let allItems = results
            .filter(r => r.status === 'fulfilled')
            .flatMap(r => r.value);
        if (category && category.toLowerCase() !== 'all') {
            allItems = allItems.filter(i => i.category.toLowerCase() === category.toLowerCase());
        }
        allItems.sort((a, b) => (b.score || 0) - (a.score || 0));
        const result = {
            total: allItems.length,
            category: category || 'all',
            updatedAt: new Date().toISOString(),
            sources: feeds.map(f => f.name),
            items: allItems,
        };
        this.cache.set(cacheKey, { data: result, at: Date.now() });
        return result;
    }
    getFeedList() {
        return RSS_FEEDS.map(f => ({ name: f.name, category: f.category, credibility: f.credibility }));
    }
    getCategories() {
        return [...new Set(RSS_FEEDS.map(f => f.category))].sort();
    }
};
exports.RssService = RssService;
exports.RssService = RssService = RssService_1 = __decorate([
    (0, common_1.Injectable)()
], RssService);
//# sourceMappingURL=rss.service.js.map