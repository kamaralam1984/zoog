import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';;
import { Software } from './software.entity';

@Injectable()
export class SoftwareService {
  constructor(@InjectRepository(Software) private repo: Repository<Software>) {}

  async findAll(page = 1, limit = 20, category?: string, type?: string) {
    const where: any = { isActive: true };
    if (category) where.category = category;
    if (type) where.type = type;
    const [data, total] = await this.repo.findAndCount({ where, skip: (page - 1) * limit, take: limit, order: { rating: 'DESC' } });
    return { data, total, page, limit };
  }

  async findOne(id: string) { return this.repo.findOne({ where: { id } }); }
  async create(data: Partial<Software>) { return this.repo.save(this.repo.create(data)); }
  async search(query: string, page = 1, limit = 10) {
    const [data, total] = await this.repo.findAndCount({
      where: [{ name: ILike(`%${query}%`) }, { category: ILike(`%${query}%`) }],
      skip: (page - 1) * limit, take: limit,
    });
    return { data, total, page, limit };
  }
}
