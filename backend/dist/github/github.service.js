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
var GithubService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GithubService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let GithubService = GithubService_1 = class GithubService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(GithubService_1.name);
        this.BASE = 'https://api.github.com';
        const token = this.config.get('GITHUB_TOKEN', '');
        this.headers = {
            'Accept': 'application/vnd.github.v3+json',
            ...(token ? { Authorization: `token ${token}` } : {}),
        };
    }
    async searchRepos(query, sort = 'stars', page = 1, limit = 10) {
        try {
            const url = `${this.BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=${sort}&per_page=${limit}&page=${page}`;
            const res = await fetch(url, { headers: this.headers });
            const data = await res.json();
            return {
                query, sort, page, limit,
                total: data.total_count || 0,
                results: (data.items || []).map((r) => ({
                    id: r.id,
                    name: r.full_name,
                    description: r.description,
                    url: r.html_url,
                    stars: r.stargazers_count,
                    forks: r.forks_count,
                    language: r.language,
                    topics: r.topics,
                    updatedAt: r.updated_at,
                    openIssues: r.open_issues_count,
                    license: r.license?.name,
                })),
                source: 'GitHub API (Free)',
            };
        }
        catch (e) {
            return { query, total: 0, results: [] };
        }
    }
    async getTrending(language = '', since = 'daily') {
        const query = language ? `language:${language} created:>2025-01-01` : 'stars:>1000 created:>2025-01-01';
        return this.searchRepos(query, 'stars', 1, 10);
    }
    async getRepo(owner, repo) {
        try {
            const res = await fetch(`${this.BASE}/repos/${owner}/${repo}`, { headers: this.headers });
            const data = await res.json();
            return {
                name: data.full_name,
                description: data.description,
                url: data.html_url,
                stars: data.stargazers_count,
                forks: data.forks_count,
                language: data.language,
                topics: data.topics,
                license: data.license?.name,
                createdAt: data.created_at,
                updatedAt: data.updated_at,
                openIssues: data.open_issues_count,
                watchers: data.watchers_count,
                source: 'GitHub API',
            };
        }
        catch (e) {
            return { error: 'Repository not found' };
        }
    }
    async searchCode(query, page = 1) {
        try {
            const url = `${this.BASE}/search/code?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
            const res = await fetch(url, { headers: this.headers });
            const data = await res.json();
            return {
                query, page,
                total: data.total_count || 0,
                results: (data.items || []).map((i) => ({
                    name: i.name,
                    path: i.path,
                    repository: i.repository?.full_name,
                    url: i.html_url,
                    htmlUrl: i.html_url,
                })),
                source: 'GitHub Code Search',
            };
        }
        catch (e) {
            return { query, total: 0, results: [] };
        }
    }
};
exports.GithubService = GithubService;
exports.GithubService = GithubService = GithubService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GithubService);
//# sourceMappingURL=github.service.js.map