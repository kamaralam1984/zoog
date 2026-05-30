import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, In } from 'typeorm';
import { KnowledgeNode, NodeType } from './graph.entity';
import { KnowledgeEdge } from './graph-edge.entity';

@Injectable()
export class GraphService implements OnModuleInit {
  private readonly logger = new Logger(GraphService.name);
  private readonly BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;

  constructor(
    @InjectRepository(KnowledgeNode) private nodeRepo: Repository<KnowledgeNode>,
    @InjectRepository(KnowledgeEdge) private edgeRepo: Repository<KnowledgeEdge>,
  ) {}

  async onModuleInit() {
    setTimeout(() => this.buildFromExistingData(), 15_000);
  }

  // ── Build graph from existing PostgreSQL data ─────────────────────────
  async buildFromExistingData() {
    const existing = await this.nodeRepo.count();
    if (existing > 10) { this.logger.log(`Graph already has ${existing} nodes`); return; }

    this.logger.log('Building Knowledge Graph from existing data...');

    try {
      const [biz, starts, soft] = await Promise.all([
        fetch(`${this.BASE}/business?limit=20`).then(r => r.json() as any),
        fetch(`${this.BASE}/startups?limit=20`).then(r => r.json() as any),
        fetch(`${this.BASE}/software?limit=20`).then(r => r.json() as any),
      ]);

      const industryMap = new Map<string, KnowledgeNode>();

      // Companies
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

      // Startups
      for (const s of starts.data || []) {
        const node = await this.upsertNode(s.name, 'startup', { description: s.description, location: s.location, industry: s.sector, website: s.website, properties: { stage: s.stage, funding: s.funding, teamSize: s.teamSize } });
        if (s.sector) {
          const indNode = await this.upsertIndustryNode(s.sector, industryMap);
          await this.upsertEdge(node, indNode, 'part_of', `${s.name} is in ${s.sector}`);
        }
      }

      // Software
      for (const s of soft.data || []) {
        const node = await this.upsertNode(s.name, 'software', { description: s.description, website: s.website, industry: s.category, properties: { type: s.type, rating: s.rating, github: s.github } });
        if (s.category) {
          const indNode = await this.upsertIndustryNode(s.category, industryMap);
          await this.upsertEdge(node, indNode, 'part_of', `${s.name} belongs to ${s.category}`);
        }
      }

      // Cross-connect companies in same industry
      const companies = await this.nodeRepo.find({ where: { type: 'company', isActive: true } });
      const byIndustry = new Map<string, KnowledgeNode[]>();
      for (const c of companies) {
        if (!c.industry) continue;
        if (!byIndustry.has(c.industry)) byIndustry.set(c.industry, []);
        byIndustry.get(c.industry)!.push(c);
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
    } catch (e: any) {
      this.logger.warn(`Graph build failed: ${e.message}`);
    }
  }

  private async upsertIndustryNode(industry: string, map: Map<string, KnowledgeNode>): Promise<KnowledgeNode> {
    if (map.has(industry)) return map.get(industry)!;
    const node = await this.upsertNode(industry, 'industry', { description: `${industry} industry sector` });
    map.set(industry, node);
    return node;
  }

  private async upsertNode(name: string, type: NodeType, fields: Partial<KnowledgeNode> = {}): Promise<KnowledgeNode> {
    let node = await this.nodeRepo.findOne({ where: { name, type } });
    if (!node) {
      node = this.nodeRepo.create({ name, type, ...fields, isActive: true });
      await this.nodeRepo.save(node);
    }
    return node;
  }

  private async upsertEdge(from: KnowledgeNode, to: KnowledgeNode, relation: string, description?: string) {
    const existing = await this.edgeRepo.findOne({ where: { fromId: from.id, toId: to.id } });
    if (existing) return existing;
    const edge = this.edgeRepo.create({ fromId: from.id, toId: to.id, fromName: from.name, toName: to.name, relation, description: description || '' });
    await this.edgeRepo.save(edge);
    await this.nodeRepo.increment({ id: from.id }, 'connectionCount', 1);
    await this.nodeRepo.increment({ id: to.id }, 'connectionCount', 1);
    return edge;
  }

  // ── Public API ─────────────────────────────────────────────────────────
  async search(query: string, type?: NodeType, limit = 20) {
    const where: any[] = [
      { name: Like(`%${query}%`), isActive: true },
      { description: Like(`%${query}%`), isActive: true },
    ];
    if (type) where.forEach(w => w.type = type);
    const nodes = await this.nodeRepo.find({ where, take: limit, order: { connectionCount: 'DESC' } });
    return { query, type, total: nodes.length, nodes };
  }

  async getNode(id: string) {
    const node = await this.nodeRepo.findOne({ where: { id } });
    if (!node) return null;
    const [outEdges, inEdges] = await Promise.all([
      this.edgeRepo.find({ where: { fromId: id } }),
      this.edgeRepo.find({ where: { toId: id } }),
    ]);
    const neighborIds = [...new Set([...outEdges.map(e => e.toId), ...inEdges.map(e => e.fromId)])];
    const neighbors = neighborIds.length > 0 ? await this.nodeRepo.find({ where: { id: In(neighborIds) } }) : [];
    return { node, outEdges, inEdges, neighbors };
  }

  async getByType(type: NodeType, page = 1, limit = 20) {
    const [nodes, total] = await this.nodeRepo.findAndCount({
      where: { type, isActive: true },
      order: { connectionCount: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { type, total, page, nodes };
  }

  async getStats() {
    const types: NodeType[] = ['company', 'startup', 'software', 'person', 'product', 'service', 'brand', 'website', 'location', 'news', 'industry', 'creator'];
    const counts = await Promise.all(types.map(t => this.nodeRepo.count({ where: { type: t } })));
    const totalEdges = await this.edgeRepo.count();
    return {
      totalNodes: counts.reduce((a, b) => a + b, 0),
      totalEdges,
      byType: Object.fromEntries(types.map((t, i) => [t, counts[i]])),
    };
  }

  async addNode(name: string, type: NodeType, fields: Partial<KnowledgeNode>) {
    return this.upsertNode(name, type, fields);
  }

  async addEdge(fromId: string, toId: string, relation: string, description?: string) {
    const [from, to] = await Promise.all([
      this.nodeRepo.findOne({ where: { id: fromId } }),
      this.nodeRepo.findOne({ where: { id: toId } }),
    ]);
    if (!from || !to) return null;
    return this.upsertEdge(from, to, relation, description);
  }

  async rebuildGraph() {
    await this.nodeRepo.delete({});
    await this.edgeRepo.delete({});
    return this.buildFromExistingData();
  }
}
