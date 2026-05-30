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
var OpenSearchService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenSearchService = void 0;
const common_1 = require("@nestjs/common");
const opensearch_1 = require("@opensearch-project/opensearch");
const config_1 = require("@nestjs/config");
let OpenSearchService = OpenSearchService_1 = class OpenSearchService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(OpenSearchService_1.name);
        this.connected = false;
        this.client = new opensearch_1.Client({
            node: config.get('OPENSEARCH_URL', 'http://localhost:9200'),
        });
    }
    async onModuleInit() {
        try {
            await this.client.cluster.health({});
            this.connected = true;
            this.logger.log('OpenSearch connected');
            await this.ensureIndices();
        }
        catch {
            this.logger.warn('OpenSearch not available — search will use DB fallback');
        }
    }
    async ensureIndices() {
        const indices = ['zoogel_web', 'zoogel_business', 'zoogel_software', 'zoogel_news'];
        for (const index of indices) {
            const exists = await this.client.indices.exists({ index });
            if (!exists.body) {
                await this.client.indices.create({
                    index,
                    body: {
                        mappings: {
                            properties: {
                                title: { type: 'text', analyzer: 'standard' },
                                description: { type: 'text' },
                                url: { type: 'keyword' },
                                category: { type: 'keyword' },
                                createdAt: { type: 'date' },
                            },
                        },
                    },
                });
                this.logger.log(`Created index: ${index}`);
            }
        }
    }
    async indexDocument(index, id, body) {
        if (!this.connected)
            return null;
        return this.client.index({ index, id, body, refresh: 'wait_for' });
    }
    async search(index, query, size = 10) {
        if (!this.connected)
            return { hits: [] };
        const res = await this.client.search({
            index,
            body: {
                query: {
                    multi_match: {
                        query,
                        fields: ['title^2', 'description', 'category'],
                        fuzziness: 'AUTO',
                    },
                },
                size,
            },
        });
        return { hits: res.body.hits.hits.map((h) => ({ id: h._id, ...h._source, score: h._score })) };
    }
    async deleteDocument(index, id) {
        if (!this.connected)
            return null;
        return this.client.delete({ index, id });
    }
    isConnected() { return this.connected; }
};
exports.OpenSearchService = OpenSearchService;
exports.OpenSearchService = OpenSearchService = OpenSearchService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], OpenSearchService);
//# sourceMappingURL=opensearch.service.js.map