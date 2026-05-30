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
var QdrantService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.QdrantService = void 0;
const common_1 = require("@nestjs/common");
const js_client_rest_1 = require("@qdrant/js-client-rest");
const config_1 = require("@nestjs/config");
const VECTOR_SIZE = 384;
let QdrantService = QdrantService_1 = class QdrantService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(QdrantService_1.name);
        this.connected = false;
        this.client = new js_client_rest_1.QdrantClient({
            url: config.get('QDRANT_URL', 'http://localhost:6333'),
        });
    }
    async onModuleInit() {
        try {
            await this.client.getCollections();
            this.connected = true;
            this.logger.log('Qdrant connected');
            await this.ensureCollections();
        }
        catch {
            this.logger.warn('Qdrant not available — vector search disabled');
        }
    }
    async ensureCollections() {
        const collections = ['zoogel_embeddings', 'zoogel_news_vectors', 'zoogel_business_vectors'];
        const existing = await this.client.getCollections();
        const names = existing.collections.map((c) => c.name);
        for (const name of collections) {
            if (!names.includes(name)) {
                await this.client.createCollection(name, {
                    vectors: { size: VECTOR_SIZE, distance: 'Cosine' },
                });
                this.logger.log(`Created Qdrant collection: ${name}`);
            }
        }
    }
    async upsert(collection, id, vector, payload) {
        if (!this.connected)
            return null;
        return this.client.upsert(collection, {
            points: [{ id, vector, payload }],
        });
    }
    async search(collection, vector, limit = 5) {
        if (!this.connected)
            return [];
        const results = await this.client.search(collection, { vector, limit, with_payload: true });
        return results.map((r) => ({ id: r.id, score: r.score, ...r.payload }));
    }
    async deletePoint(collection, id) {
        if (!this.connected)
            return null;
        return this.client.delete(collection, { points: [id] });
    }
    isConnected() { return this.connected; }
};
exports.QdrantService = QdrantService;
exports.QdrantService = QdrantService = QdrantService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], QdrantService);
//# sourceMappingURL=qdrant.service.js.map