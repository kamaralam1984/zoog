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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const business_entity_1 = require("./business.entity");
let BusinessService = class BusinessService {
    constructor(repo) {
        this.repo = repo;
    }
    async findAll(page = 1, limit = 20, industry, search) {
        const where = { isActive: true };
        if (industry)
            where.industry = industry;
        if (search)
            where.name = (0, typeorm_2.ILike)(`%${search}%`);
        const [data, total] = await this.repo.findAndCount({ where, skip: (page - 1) * limit, take: limit, order: { rating: 'DESC' } });
        return { data, total, page, limit };
    }
    async findOne(id) { return this.repo.findOne({ where: { id } }); }
    async create(data) { return this.repo.save(this.repo.create(data)); }
    async search(query, page = 1, limit = 10) {
        const [data, total] = await this.repo.findAndCount({
            where: [{ name: (0, typeorm_2.ILike)(`%${query}%`) }, { industry: (0, typeorm_2.ILike)(`%${query}%`) }],
            skip: (page - 1) * limit, take: limit,
        });
        return { data, total, page, limit };
    }
    async getAnalytics() {
        const rows = await this.repo
            .createQueryBuilder('b')
            .select('b.industry', 'industry')
            .addSelect('COUNT(*)', 'count')
            .addSelect('AVG(CAST(b.rating AS FLOAT))', 'avgRating')
            .where('b.isActive = true AND b.industry IS NOT NULL')
            .groupBy('b.industry')
            .orderBy('count', 'DESC')
            .getRawMany();
        const total = await this.repo.count({ where: { isActive: true } });
        return {
            total,
            industries: rows.map(r => ({
                industry: r.industry,
                count: parseInt(r.count),
                avgRating: parseFloat(parseFloat(r.avgRating).toFixed(1)),
            })),
        };
    }
    async getTopRankings(limit = 10) {
        const data = await this.repo.find({
            where: { isActive: true },
            order: { rating: 'DESC' },
            take: limit,
        });
        return data.map((b, i) => ({ rank: i + 1, ...b }));
    }
    async getCompetitors(id, limit = 5) {
        const target = await this.repo.findOne({ where: { id } });
        if (!target?.industry)
            return [];
        return this.repo.find({
            where: { industry: target.industry, isActive: true, id: (0, typeorm_2.Not)(id) },
            order: { rating: 'DESC' },
            take: limit,
        });
    }
};
exports.BusinessService = BusinessService;
exports.BusinessService = BusinessService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(business_entity_1.Business)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], BusinessService);
//# sourceMappingURL=business.service.js.map