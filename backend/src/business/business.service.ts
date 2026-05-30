import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, Not } from 'typeorm';
import { Business } from './business.entity';

@Injectable()
export class BusinessService {
  constructor(@InjectRepository(Business) private repo: Repository<Business>) {}

  async findAll(page = 1, limit = 20, industry?: string, search?: string) {
    const where: any = { isActive: true };
    if (industry) where.industry = industry;
    if (search) where.name = ILike(`%${search}%`);
    const [data, total] = await this.repo.findAndCount({ where, skip: (page - 1) * limit, take: limit, order: { rating: 'DESC' } });
    return { data, total, page, limit };
  }

  async findOne(id: string) { return this.repo.findOne({ where: { id } }); }

  async create(data: Partial<Business>) { return this.repo.save(this.repo.create(data)); }

  async search(query: string, page = 1, limit = 10) {
    const [data, total] = await this.repo.findAndCount({
      where: [{ name: ILike(`%${query}%`) }, { industry: ILike(`%${query}%`) }],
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

  async getCompetitors(id: string, limit = 5) {
    const target = await this.repo.findOne({ where: { id } });
    if (!target?.industry) return [];
    return this.repo.find({
      where: { industry: target.industry, isActive: true, id: Not(id) },
      order: { rating: 'DESC' },
      take: limit,
    });
  }
}
