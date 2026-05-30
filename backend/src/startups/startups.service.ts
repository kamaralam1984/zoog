import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';;
import { Startup } from './startup.entity';

@Injectable()
export class StartupsService {
  constructor(@InjectRepository(Startup) private repo: Repository<Startup>) {}

  async findAll(page = 1, limit = 20, sector?: string, stage?: string) {
    const where: any = { isActive: true };
    if (sector) where.sector = sector;
    if (stage) where.stage = stage;
    const [data, total] = await this.repo.findAndCount({ where, skip: (page - 1) * limit, take: limit, order: { createdAt: 'DESC' } });
    return { data, total, page, limit };
  }

  async findOne(id: string) { return this.repo.findOne({ where: { id } }); }
  async create(data: Partial<Startup>) { return this.repo.save(this.repo.create(data)); }
  async search(query: string, page = 1, limit = 10) {
    const [data, total] = await this.repo.findAndCount({
      where: [{ name: ILike(`%${query}%`) }, { sector: ILike(`%${query}%`) }],
      skip: (page - 1) * limit, take: limit,
    });
    return { data, total, page, limit };
  }
}
