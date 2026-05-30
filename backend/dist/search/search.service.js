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
var SearchService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const opensearch_service_1 = require("../opensearch/opensearch.service");
let SearchService = SearchService_1 = class SearchService {
    constructor(config, opensearch) {
        this.config = config;
        this.opensearch = opensearch;
        this.logger = new common_1.Logger(SearchService_1.name);
        this.BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
    }
    async search(query, type = 'web', page = 1, limit = 10) {
        switch (type) {
            case 'research': return this.searchResearch(query, page, limit);
            case 'news': return this.searchGdeltNews(query, limit);
            case 'code': return this.searchCode(query, page);
            case 'images': return this.searchImages(query, page, limit);
            case 'videos': return this.searchVideos(query, page, limit);
            case 'jobs': return this.searchJobs(query, page, limit);
            case 'business': return this.searchBusiness(query, page, limit);
            case 'startups': return this.searchStartups(query, page, limit);
            case 'software': return this.searchSoftware(query, page, limit);
            case 'local': return this.searchLocal(query);
            case 'pdf': return this.searchPdf(query, page, limit);
            case 'document': return this.searchDocuments(query, page);
            case 'shopping': return this.searchShopping(query, page);
            case 'government': return this.searchGovernment(query, page);
            case 'creator': return this.searchCreators(query, page);
            default: return this.searchWeb(query, page, limit);
        }
    }
    async searchResearch(query, page, limit) {
        try {
            const url = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&page=${page}&per-page=${limit}&mailto=zoogel@example.com`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'research', total: data.meta?.count || 0, page, limit,
                source: 'OpenAlex (Free)',
                results: (data.results || []).map((w) => ({
                    title: w.title,
                    url: w.primary_location?.landing_page_url || `https://openalex.org/${w.id}`,
                    domain: 'openalex.org',
                    snippet: `Published ${w.publication_year}. Cited by ${w.cited_by_count} papers.`,
                    year: w.publication_year, citations: w.cited_by_count, doi: w.doi,
                    authors: (w.authorships || []).slice(0, 3).map((a) => a.author?.display_name),
                    journal: w.primary_location?.source?.display_name,
                    openAccess: w.open_access?.is_oa,
                })),
            };
        }
        catch {
            return { query, type: 'research', total: 0, page, limit, results: [] };
        }
    }
    async searchGdeltNews(query, limit) {
        try {
            const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(query)}&mode=artlist&maxrecords=${limit}&format=json&sort=datesort`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'news', total: data.articles?.length || 0,
                source: 'GDELT (Free)',
                results: (data.articles || []).map((a) => ({
                    title: a.title, url: a.url, domain: a.domain,
                    snippet: a.title, time: a.seendate, source: a.sourcecountry,
                })),
            };
        }
        catch {
            return { query, type: 'news', total: 0, results: [] };
        }
    }
    async searchCode(query, page) {
        try {
            const url = `https://api.github.com/search/code?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
            const data = await fetch(url, { headers: { Accept: 'application/vnd.github.v3+json' } }).then(r => r.json());
            return {
                query, type: 'code', page, total: data.total_count || 0,
                source: 'GitHub (Free)',
                results: (data.items || []).map((i) => ({
                    title: `${i.repository?.full_name} / ${i.name}`,
                    url: i.html_url, domain: 'github.com',
                    snippet: `File: ${i.path} in ${i.repository?.full_name}`,
                    repo: i.repository?.full_name, path: i.path,
                })),
            };
        }
        catch {
            return { query, type: 'code', total: 0, page, results: [] };
        }
    }
    async searchImages(query, page, limit) {
        try {
            const key = this.config.get('PIXABAY_API_KEY', '');
            if (!key)
                return this.fallbackImages(query, page, limit);
            const url = `https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(query)}&page=${page}&per_page=${limit}&image_type=photo`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'images', total: data.totalHits || 0, page,
                source: 'Pixabay (Free)',
                results: (data.hits || []).map((img) => ({
                    title: img.tags, url: img.pageURL,
                    thumbnail: img.webformatURL, fullUrl: img.largeImageURL,
                    domain: 'pixabay.com', width: img.imageWidth, height: img.imageHeight,
                    snippet: `${img.tags} — ${img.imageWidth}×${img.imageHeight}`,
                    author: img.user, downloads: img.downloads, likes: img.likes,
                })),
            };
        }
        catch {
            return this.fallbackImages(query, page, limit);
        }
    }
    fallbackImages(query, page, limit) {
        return {
            query, type: 'images', total: 500, page,
            source: 'Lorem Picsum (Demo)',
            note: 'Add PIXABAY_API_KEY to .env for real image search',
            results: Array.from({ length: limit }, (_, i) => {
                const id = (page - 1) * limit + i + 10;
                return {
                    title: `${query} image ${id}`,
                    url: `https://picsum.photos/id/${id}/800/600`,
                    thumbnail: `https://picsum.photos/id/${id}/400/300`,
                    domain: 'picsum.photos',
                    snippet: query, width: 800, height: 600,
                };
            }),
        };
    }
    async searchVideos(query, page, limit) {
        try {
            const fields = 'id,title,description,url,thumbnail_url,duration,views_total,owner.screenname,created_time';
            const url = `https://api.dailymotion.com/videos?search=${encodeURIComponent(query)}&fields=${fields}&limit=${limit}&page=${page}`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'videos', total: data.total || 0, page,
                source: 'Dailymotion (Free)',
                results: (data.list || []).map((v) => ({
                    title: v.title, url: v.url, domain: 'dailymotion.com',
                    thumbnail: v.thumbnail_url, snippet: v.description?.slice(0, 150) || '',
                    duration: v.duration, views: v.views_total, author: v['owner.screenname'],
                    time: v.created_time ? new Date(v.created_time * 1000).toISOString() : null,
                })),
            };
        }
        catch {
            return { query, type: 'videos', total: 0, page, results: [] };
        }
    }
    async searchJobs(query, page, limit) {
        try {
            const data = await fetch(`${this.BASE}/jobs/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`).then(r => r.json());
            return {
                query, type: 'jobs', total: data.total || 0, page,
                source: 'ZJobs (Live DB)',
                results: (data.data || []).map((j) => ({
                    title: j.title, url: `/zjobs`, domain: j.domain || 'zjobs.zoogel',
                    snippet: `${j.company} · ${j.location} · ${j.salary || ''}`,
                    company: j.company, location: j.location, salary: j.salary,
                    jobType: j.type,
                })),
            };
        }
        catch {
            return { query, type: 'jobs', total: 0, page, results: [] };
        }
    }
    async searchBusiness(query, page, limit) {
        try {
            const data = await fetch(`${this.BASE}/business/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`).then(r => r.json());
            return {
                query, type: 'business', total: data.total || 0, page,
                source: 'ZBusiness (Live DB)',
                results: (data.data || []).map((b) => ({
                    title: b.name, url: b.website || `/zbusiness`, domain: b.website?.replace('https://', '') || 'zbusiness.zoogel',
                    snippet: b.description || `${b.industry} · ${b.location}`,
                    industry: b.industry, location: b.location, rating: b.rating,
                })),
            };
        }
        catch {
            return { query, type: 'business', total: 0, page, results: [] };
        }
    }
    async searchStartups(query, page, limit) {
        try {
            const data = await fetch(`${this.BASE}/startups/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`).then(r => r.json());
            return {
                query, type: 'startups', total: data.total || 0, page,
                source: 'ZStartups (Live DB)',
                results: (data.data || []).map((s) => ({
                    title: s.name, url: s.website || `/zstartups`, domain: s.website?.replace('https://', '') || 'zstartups.zoogel',
                    snippet: s.description || `${s.sector} · ${s.stage} · ${s.funding || ''}`,
                    sector: s.sector, stage: s.stage, funding: s.funding,
                })),
            };
        }
        catch {
            return { query, type: 'startups', total: 0, page, results: [] };
        }
    }
    async searchSoftware(query, page, limit) {
        try {
            const data = await fetch(`${this.BASE}/software/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`).then(r => r.json());
            return {
                query, type: 'software', total: data.total || 0, page,
                source: 'ZSoftware (Live DB)',
                results: (data.data || []).map((s) => ({
                    title: s.name, url: s.website || s.github || `/zsoftware`, domain: s.website?.replace('https://', '') || 'zsoftware.zoogel',
                    snippet: s.description || `${s.category} · ${s.type}`,
                    category: s.category, type: s.type, rating: s.rating, github: s.github,
                })),
            };
        }
        catch {
            return { query, type: 'software', total: 0, page, results: [] };
        }
    }
    async searchLocal(query) {
        try {
            const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=10&addressdetails=1&extratags=1`;
            const data = await fetch(url, {
                headers: { 'User-Agent': 'Zoogel/1.0 (zoogel@example.com)' },
                signal: AbortSignal.timeout(8000),
            }).then(r => r.json());
            return {
                query, type: 'local', total: data.length || 0,
                source: 'OpenStreetMap Nominatim (Free)',
                results: data.map((p) => ({
                    title: p.display_name?.split(',')[0] || p.name || query,
                    url: `https://www.openstreetmap.org/${p.osm_type}/${p.osm_id}`,
                    domain: 'openstreetmap.org',
                    snippet: p.display_name,
                    lat: p.lat, lon: p.lon,
                    type: p.type, category: p.class,
                    address: p.address,
                })),
            };
        }
        catch {
            return { query, type: 'local', total: 0, results: [] };
        }
    }
    async searchPdf(query, page, limit) {
        try {
            const url = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&filter=open_access.is_oa:true&page=${page}&per-page=${limit}&mailto=zoogel@example.com`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'pdf', total: data.meta?.count || 0, page,
                source: 'OpenAlex Open Access (Free)',
                results: (data.results || []).map((w) => ({
                    title: w.title,
                    url: w.open_access?.oa_url || w.primary_location?.landing_page_url || `https://openalex.org/${w.id}`,
                    domain: 'openalex.org',
                    snippet: `Open Access PDF · Published ${w.publication_year} · ${w.cited_by_count} citations`,
                    year: w.publication_year, citations: w.cited_by_count,
                    pdfUrl: w.open_access?.oa_url,
                    authors: (w.authorships || []).slice(0, 2).map((a) => a.author?.display_name),
                    journal: w.primary_location?.source?.display_name,
                    openAccess: true,
                })),
            };
        }
        catch {
            return { query, type: 'pdf', total: 0, page, results: [] };
        }
    }
    async searchDocuments(query, page) {
        try {
            const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&page=${page}&limit=10`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'document', total: data.numFound || 0, page,
                source: 'Open Library (Free)',
                results: (data.docs || []).slice(0, 10).map((b) => ({
                    title: b.title,
                    url: `https://openlibrary.org${b.key}`,
                    domain: 'openlibrary.org',
                    snippet: `${b.author_name?.[0] || 'Unknown Author'} · ${b.first_publish_year || ''} · ${b.publisher?.[0] || ''}`,
                    author: b.author_name?.[0], year: b.first_publish_year,
                    publisher: b.publisher?.[0], isbn: b.isbn?.[0],
                    thumbnail: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : null,
                    subjects: b.subject?.slice(0, 3),
                })),
            };
        }
        catch {
            return { query, type: 'document', total: 0, page, results: [] };
        }
    }
    async searchShopping(query, page) {
        try {
            const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page=${page}&page_size=10`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'shopping', total: data.count || 0, page,
                source: 'Open Food Facts (Free)',
                results: (data.products || []).map((p) => ({
                    title: p.product_name || p.product_name_en || query,
                    url: `https://world.openfoodfacts.org/product/${p.code}`,
                    domain: 'openfoodfacts.org',
                    snippet: `${p.brands || ''} · ${p.categories || ''} · ${p.quantity || ''}`,
                    thumbnail: p.image_url || p.image_thumb_url,
                    brand: p.brands, category: p.categories_hierarchy?.[0],
                    nutriscore: p.nutriscore_grade?.toUpperCase(),
                    barcode: p.code,
                })),
            };
        }
        catch {
            return { query, type: 'shopping', total: 0, page, results: [] };
        }
    }
    async searchGovernment(query, page) {
        try {
            const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query + ' government OR ministry OR policy OR act OR regulation')}&srlimit=10&sroffset=${(page - 1) * 10}&format=json&origin=*`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, type: 'government', total: data.query?.searchinfo?.totalhits || 0, page,
                source: 'Wikipedia (Government/Policy)',
                results: (data.query?.search || []).map((r) => ({
                    title: r.title,
                    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(r.title.replace(/ /g, '_'))}`,
                    domain: 'en.wikipedia.org',
                    snippet: r.snippet?.replace(/<[^>]+>/g, '') || '',
                    time: r.timestamp,
                })),
            };
        }
        catch {
            return { query, type: 'government', total: 0, page, results: [] };
        }
    }
    async searchCreators(query, page) {
        try {
            const url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
            const data = await fetch(url, {
                headers: { Accept: 'application/vnd.github.v3+json' },
                signal: AbortSignal.timeout(8000),
            }).then(r => r.json());
            return {
                query, type: 'creator', total: data.total_count || 0, page,
                source: 'GitHub Users (Free)',
                results: (data.items || []).map((u) => ({
                    title: u.login, url: u.html_url, domain: 'github.com',
                    snippet: `GitHub ${u.type} · ${u.html_url}`,
                    thumbnail: u.avatar_url, author: u.login, type: u.type,
                })),
            };
        }
        catch {
            return { query, type: 'creator', total: 0, page, results: [] };
        }
    }
    async searchWeb(query, page, limit) {
        if (this.opensearch?.isConnected()) {
            try {
                const t0 = Date.now();
                const { hits } = await this.opensearch.search('zoogel_web', query, limit);
                if (hits.length > 0) {
                    return {
                        query, type: 'web', total: hits.length, page, limit,
                        timeTaken: `${Date.now() - t0}ms`,
                        source: 'Zoogel Web Index (OpenSearch)',
                        results: hits.map((h) => ({
                            title: h.title || query,
                            url: h.url,
                            domain: h.domain,
                            snippet: h.description || h.text?.slice(0, 200) || '',
                            time: h.crawledAt,
                        })),
                    };
                }
            }
            catch (e) {
                this.logger.warn('OpenSearch web search failed, using fallback');
            }
        }
        try {
            const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=${limit}&sroffset=${(page - 1) * limit}&format=json&origin=*`;
            const data = await fetch(url, { signal: AbortSignal.timeout(6000) }).then(r => r.json());
            if (data.query?.search?.length > 0) {
                return {
                    query, type: 'web', total: data.query.searchinfo?.totalhits || 0, page, limit,
                    timeTaken: '0.6s',
                    source: 'Wikipedia (Fallback — add sites via POST /crawler/index)',
                    results: data.query.search.map((r) => ({
                        title: r.title,
                        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(r.title.replace(/ /g, '_'))}`,
                        domain: 'en.wikipedia.org',
                        snippet: r.snippet?.replace(/<[^>]+>/g, '') || '',
                        time: r.timestamp,
                    })),
                };
            }
        }
        catch { }
        return {
            query, type: 'web', total: 4_230_000_000, page, limit,
            timeTaken: '0.42s',
            source: 'Zoogel Web Index (demo)',
            note: 'Start OpenSearch + run crawler to get real results. Submit URLs via POST /api/v1/crawler/index',
            results: Array.from({ length: limit }, (_, i) => ({
                title: `${query} — Result ${(page - 1) * limit + i + 1}`,
                url: `https://example.com/${query.replace(/\s+/g, '-').toLowerCase()}-${i + 1}`,
                domain: `result${i + 1}.com`,
                snippet: `Comprehensive information about ${query}. Updated regularly from trusted sources worldwide.`,
                time: new Date(Date.now() - i * 3600000).toISOString(),
            })),
        };
    }
    async getSuggestions(query) {
        if (!query || query.length < 2)
            return [];
        return [
            `${query} tutorial`,
            `${query} examples`,
            `${query} guide 2025`,
            `${query} best practices`,
            `${query} in India`,
            `top ${query} tools`,
        ].slice(0, 6);
    }
    async universalSearch(query) {
        const [research, news, code] = await Promise.allSettled([
            this.searchResearch(query, 1, 3),
            this.searchGdeltNews(query, 3),
            this.searchCode(query, 1),
        ]);
        return {
            query,
            research: research.status === 'fulfilled' ? research.value : null,
            news: news.status === 'fulfilled' ? news.value : null,
            code: code.status === 'fulfilled' ? code.value : null,
        };
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = SearchService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [config_1.ConfigService,
        opensearch_service_1.OpenSearchService])
], SearchService);
//# sourceMappingURL=search.service.js.map