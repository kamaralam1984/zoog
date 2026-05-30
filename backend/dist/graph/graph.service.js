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
var GraphService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GraphService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const graph_entity_1 = require("./graph.entity");
const graph_edge_entity_1 = require("./graph-edge.entity");
let GraphService = GraphService_1 = class GraphService {
    constructor(nodeRepo, edgeRepo) {
        this.nodeRepo = nodeRepo;
        this.edgeRepo = edgeRepo;
        this.logger = new common_1.Logger(GraphService_1.name);
        this.BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
    }
    async onModuleInit() {
        setTimeout(() => this.buildFromExistingData(), 15_000);
    }
    async buildFromExistingData() {
        const existing = await this.nodeRepo.count();
        if (existing > 10) {
            this.logger.log(`Graph already has ${existing} nodes`);
            return;
        }
        this.logger.log('Building Knowledge Graph from existing data...');
        try {
            const [biz, starts, soft] = await Promise.all([
                fetch(`${this.BASE}/business?limit=20`).then(r => r.json()),
                fetch(`${this.BASE}/startups?limit=20`).then(r => r.json()),
                fetch(`${this.BASE}/software?limit=20`).then(r => r.json()),
            ]);
            const industryMap = new Map();
            for (const b of biz.data || []) {
                const node = await this.upsertNode(b.name, 'company', { description: b.description, location: b.location, industry: b.industry, website: b.website, properties: { rating: b.rating, employees: b.employees, founded: b.founded } });
                if (b.industry) {
                    const indNode = await this.upsertIndustryNode(b.industry, industryMap);
                    await this.upsertEdge(node, indNode, 'part_of', `${b.name} operates in ${b.industry}`);
                    if (b.location) {
                        const locNode = await this.upsertNode(b.location.split(',')[0].trim(), 'location', { description: `Location: ${b.location}`, location: b.location });
                        await this.upsertEdge(node, locNode, 'located_in', `${b.name} is located in ${b.location}`);
                    }
                }
            }
            for (const s of starts.data || []) {
                const node = await this.upsertNode(s.name, 'startup', { description: s.description, location: s.location, industry: s.sector, website: s.website, properties: { stage: s.stage, funding: s.funding, teamSize: s.teamSize } });
                if (s.sector) {
                    const indNode = await this.upsertIndustryNode(s.sector, industryMap);
                    await this.upsertEdge(node, indNode, 'part_of', `${s.name} is in ${s.sector}`);
                }
            }
            for (const s of soft.data || []) {
                const node = await this.upsertNode(s.name, 'software', { description: s.description, website: s.website, industry: s.category, properties: { type: s.type, rating: s.rating, github: s.github } });
                if (s.category) {
                    const indNode = await this.upsertIndustryNode(s.category, industryMap);
                    await this.upsertEdge(node, indNode, 'part_of', `${s.name} belongs to ${s.category}`);
                }
            }
            const companies = await this.nodeRepo.find({ where: { type: 'company', isActive: true } });
            const byIndustry = new Map();
            for (const c of companies) {
                if (!c.industry)
                    continue;
                if (!byIndustry.has(c.industry))
                    byIndustry.set(c.industry, []);
                byIndustry.get(c.industry).push(c);
            }
            for (const [industry, nodes] of byIndustry) {
                for (let i = 0; i < nodes.length; i++) {
                    for (let j = i + 1; j < Math.min(nodes.length, i + 3); j++) {
                        await this.upsertEdge(nodes[i], nodes[j], 'competes_with', `Both in ${industry}`);
                    }
                }
            }
            const total = await this.nodeRepo.count();
            const edges = await this.edgeRepo.count();
            this.logger.log(`Knowledge Graph built: ${total} nodes, ${edges} edges`);
        }
        catch (e) {
            this.logger.warn(`Graph build failed: ${e.message}`);
        }
    }
    async upsertIndustryNode(industry, map) {
        if (map.has(industry))
            return map.get(industry);
        const node = await this.upsertNode(industry, 'industry', { description: `${industry} industry sector` });
        map.set(industry, node);
        return node;
    }
    async upsertNode(name, type, fields = {}) {
        let node = await this.nodeRepo.findOne({ where: { name, type } });
        if (!node) {
            node = this.nodeRepo.create({ name, type, ...fields, isActive: true });
            await this.nodeRepo.save(node);
        }
        return node;
    }
    async upsertEdge(from, to, relation, description) {
        const existing = await this.edgeRepo.findOne({ where: { fromId: from.id, toId: to.id } });
        if (existing)
            return existing;
        const edge = this.edgeRepo.create({ fromId: from.id, toId: to.id, fromName: from.name, toName: to.name, relation, description: description || '' });
        await this.edgeRepo.save(edge);
        await this.nodeRepo.increment({ id: from.id }, 'connectionCount', 1);
        await this.nodeRepo.increment({ id: to.id }, 'connectionCount', 1);
        return edge;
    }
    async search(query, type, limit = 20) {
        const where = [
            { name: (0, typeorm_2.Like)(`%${query}%`), isActive: true },
            { description: (0, typeorm_2.Like)(`%${query}%`), isActive: true },
        ];
        if (type)
            where.forEach(w => w.type = type);
        const nodes = await this.nodeRepo.find({ where, take: limit, order: { connectionCount: 'DESC' } });
        return { query, type, total: nodes.length, nodes };
    }
    async getNode(id) {
        const node = await this.nodeRepo.findOne({ where: { id } });
        if (!node)
            return null;
        const [outEdges, inEdges] = await Promise.all([
            this.edgeRepo.find({ where: { fromId: id } }),
            this.edgeRepo.find({ where: { toId: id } }),
        ]);
        const neighborIds = [...new Set([...outEdges.map(e => e.toId), ...inEdges.map(e => e.fromId)])];
        const neighbors = neighborIds.length > 0 ? await this.nodeRepo.find({ where: { id: (0, typeorm_2.In)(neighborIds) } }) : [];
        return { node, outEdges, inEdges, neighbors };
    }
    async getByType(type, page = 1, limit = 20) {
        const [nodes, total] = await this.nodeRepo.findAndCount({
            where: { type, isActive: true },
            order: { connectionCount: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { type, total, page, nodes };
    }
    async getStats() {
        const types = ['company', 'startup', 'software', 'person', 'product', 'service', 'brand', 'website', 'location', 'news', 'industry', 'creator'];
        const counts = await Promise.all(types.map(t => this.nodeRepo.count({ where: { type: t } })));
        const totalEdges = await this.edgeRepo.count();
        return {
            totalNodes: counts.reduce((a, b) => a + b, 0),
            totalEdges,
            byType: Object.fromEntries(types.map((t, i) => [t, counts[i]])),
        };
    }
    async addNode(name, type, fields) {
        return this.upsertNode(name, type, fields);
    }
    async addEdge(fromId, toId, relation, description) {
        const [from, to] = await Promise.all([
            this.nodeRepo.findOne({ where: { id: fromId } }),
            this.nodeRepo.findOne({ where: { id: toId } }),
        ]);
        if (!from || !to)
            return null;
        return this.upsertEdge(from, to, relation, description);
    }
    async rebuildGraph() {
        await this.nodeRepo.delete({});
        await this.edgeRepo.delete({});
        return this.buildFromExistingData();
    }
};
exports.GraphService = GraphService;
exports.GraphService = GraphService = GraphService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(graph_entity_1.KnowledgeNode)),
    __param(1, (0, typeorm_1.InjectRepository)(graph_edge_entity_1.KnowledgeEdge)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], GraphService);
//# sourceMappingURL=graph.service.js.map