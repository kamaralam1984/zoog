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
exports.StartupsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
;
const startup_entity_1 = require("./startup.entity");
let StartupsService = class StartupsService {
    constructor(repo) {
        this.repo = repo;
    }
    async findAll(page = 1, limit = 20, sector, stage) {
        const where = { isActive: true };
        if (sector)
            where.sector = sector;
        if (stage)
            where.stage = stage;
        const [data, total] = await this.repo.findAndCount({ where, skip: (page - 1) * limit, take: limit, order: { createdAt: 'DESC' } });
        return { data, total, page, limit };
    }
    async findOne(id) { return this.repo.findOne({ where: { id } }); }
    async create(data) { return this.repo.save(this.repo.create(data)); }
    async search(query, page = 1, limit = 10) {
        const [data, total] = await this.repo.findAndCount({
            where: [{ name: (0, typeorm_2.ILike)(`%${query}%`) }, { sector: (0, typeorm_2.ILike)(`%${query}%`) }],
            skip: (page - 1) * limit, take: limit,
        });
        return { data, total, page, limit };
    }
};
exports.StartupsService = StartupsService;
exports.StartupsService = StartupsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(startup_entity_1.Startup)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], StartupsService);
//# sourceMappingURL=startups.service.js.map