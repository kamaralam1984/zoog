"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var DiscoveryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscoveryService = void 0;
const common_1 = require("@nestjs/common");
let DiscoveryService = DiscoveryService_1 = class DiscoveryService {
    constructor() {
        this.logger = new common_1.Logger(DiscoveryService_1.name);
    }
    async discoverCreators(query, type = 'all', page = 1) {
        try {
            const q = type === 'all' ? query : `${query} ${type}`;
            const url = `https://api.github.com/search/users?q=${encodeURIComponent(q)}&per_page=12&page=${page}`;
            const data = await fetch(url, {
                headers: { Accept: 'application/vnd.github.v3+json' },
                signal: AbortSignal.timeout(8000),
            }).then(r => r.json());
            const enriched = await Promise.allSettled((data.items || []).slice(0, 6).map((u) => fetch(u.url, { headers: { Accept: 'application/vnd.github.v3+json' } })
                .then(r => r.json()).catch(() => u)));
            const profiles = enriched.map((r, i) => r.status === 'fulfilled' ? r.value : (data.items || [])[i]);
            return {
                query, type, total: data.total_count || 0, page,
                source: 'GitHub (Free)',
                creators: profiles.map((u) => ({
                    id: u.id, login: u.login, name: u.name || u.login,
                    avatar: u.avatar_url, url: u.html_url,
                    bio: u.bio || '', location: u.location,
                    followers: u.followers, following: u.following,
                    repos: u.public_repos, type: u.type,
                    company: u.company, blog: u.blog,
                    twitter: u.twitter_username,
                })),
            };
        }
        catch (e) {
            return { query, type, total: 0, page, creators: [], error: 'Creator discovery unavailable' };
        }
    }
    async getTrendingCreators(language = '') {
        try {
            const q = `followers:>1000${language ? ` language:${language}` : ''}`;
            const url = `https://api.github.com/search/users?q=${encodeURIComponent(q)}&sort=followers&order=desc&per_page=10`;
            const data = await fetch(url, {
                headers: { Accept: 'application/vnd.github.v3+json' },
                signal: AbortSignal.timeout(8000),
            }).then(r => r.json());
            return {
                language, source: 'GitHub',
                creators: (data.items || []).map((u) => ({
                    login: u.login, name: u.login, avatar: u.avatar_url,
                    url: u.html_url, type: u.type,
                })),
            };
        }
        catch {
            return { language, creators: [] };
        }
    }
    async discoverAgencies(query, page = 1) {
        try {
            const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(query + ' agency')}&type=item&language=en&limit=10&format=json&origin=*`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, page, source: 'Wikidata + DB',
                agencies: (data.search || []).map((e) => ({
                    id: e.id, name: e.label, description: e.description || '',
                    url: `https://www.wikidata.org/wiki/${e.id}`,
                    type: 'Agency',
                })),
            };
        }
        catch {
            return { query, page, agencies: [] };
        }
    }
    async discoverWebsites(query, page = 1) {
        try {
            const offset = (page - 1) * 10;
            const url = `https://web.archive.org/cdx/search/cdx?url=*.${encodeURIComponent(query)}*&output=json&limit=10&offset=${offset}&fl=original,timestamp,statuscode&collapse=urlkey&filter=statuscode:200`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            const rows = Array.isArray(data) ? data.slice(1) : [];
            return {
                query, page, source: 'Wayback Machine (Free)',
                websites: rows.map((r) => ({
                    url: r[0], timestamp: r[1], status: r[2],
                    domain: new URL(r[0]).hostname,
                    title: new URL(r[0]).hostname,
                    snippet: `Archived on ${r[1]?.slice(0, 4)}-${r[1]?.slice(4, 6)}-${r[1]?.slice(6, 8)}`,
                })),
            };
        }
        catch {
            return { query, page, websites: [] };
        }
    }
    async discoverProducts(query, page = 1) {
        try {
            const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&action=process&json=1&page=${page}&page_size=12`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, page, total: data.count || 0, source: 'Open Food Facts (Free)',
                products: (data.products || []).map((p) => ({
                    id: p.code, name: p.product_name || p.product_name_en || query,
                    brand: p.brands, category: p.categories_hierarchy?.[0],
                    image: p.image_url || p.image_thumb_url,
                    url: `https://world.openfoodfacts.org/product/${p.code}`,
                    nutriscore: p.nutriscore_grade?.toUpperCase(),
                    quantity: p.quantity, countries: p.countries,
                })),
            };
        }
        catch {
            return { query, page, total: 0, products: [] };
        }
    }
    async discoverBrands(query, page = 1) {
        try {
            const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(query)}&type=item&language=en&limit=12&format=json&origin=*`;
            const data = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
            return {
                query, page, source: 'Wikidata (Free)',
                brands: (data.search || []).map((e) => ({
                    id: e.id, name: e.label, description: e.description || '',
                    url: `https://www.wikidata.org/wiki/${e.id}`,
                    conceptUri: e.concepturi,
                })),
            };
        }
        catch {
            return { query, page, brands: [] };
        }
    }
    async discoverLocal(query, lat, lon, type = 'business') {
        try {
            let url;
            if (lat && lon) {
                url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=12&addressdetails=1&lat=${lat}&lon=${lon}&radius=5000`;
            }
            else {
                url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=12&addressdetails=1`;
            }
            const data = await fetch(url, {
                headers: { 'User-Agent': 'Zoogel/1.0 (zoogel@example.com)' },
                signal: AbortSignal.timeout(8000),
            }).then(r => r.json());
            return {
                query, type, source: 'OpenStreetMap Nominatim (Free)',
                places: data.map((p) => ({
                    id: p.osm_id, name: p.display_name?.split(',')[0] || query,
                    fullAddress: p.display_name, lat: parseFloat(p.lat), lon: parseFloat(p.lon),
                    type: p.type, category: p.class,
                    mapUrl: `https://www.openstreetmap.org/${p.osm_type}/${p.osm_id}`,
                })),
            };
        }
        catch {
            return { query, type, places: [] };
        }
    }
    async discoverMarketplace(query, page = 1) {
        try {
            const ghUrl = `https://api.github.com/search/repositories?q=${encodeURIComponent(query + ' marketplace OR ecommerce OR store')}&sort=stars&order=desc&per_page=6&page=${page}`;
            const [ghData, foodData] = await Promise.all([
                fetch(ghUrl, { headers: { Accept: 'application/vnd.github.v3+json' }, signal: AbortSignal.timeout(8000) }).then(r => r.json()),
                fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&action=process&json=1&page=${page}&page_size=6`).then(r => r.json()),
            ]);
            const repos = (ghData.items || []).map((r) => ({
                type: 'repo', id: r.id, name: r.full_name, description: r.description,
                url: r.html_url, stars: r.stargazers_count, language: r.language,
                category: 'Open Source Marketplace',
            }));
            const products = (foodData.products || []).slice(0, 6).map((p) => ({
                type: 'product', id: p.code, name: p.product_name || query,
                brand: p.brands, image: p.image_url,
                url: `https://world.openfoodfacts.org/product/${p.code}`,
                category: p.categories_hierarchy?.[0] || 'Product',
            }));
            return { query, page, source: 'GitHub + Open Food Facts', items: [...repos, ...products] };
        }
        catch {
            return { query, page, items: [] };
        }
    }
};
exports.DiscoveryService = DiscoveryService;
exports.DiscoveryService = DiscoveryService = DiscoveryService_1 = __decorate([
    (0, common_1.Injectable)()
], DiscoveryService);
//# sourceMappingURL=discovery.service.js.map