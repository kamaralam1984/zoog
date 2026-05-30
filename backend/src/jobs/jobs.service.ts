import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindManyOptions } from 'typeorm';
import { Job } from './job.entity';

@Injectable()
export class JobsService {
  constructor(@InjectRepository(Job) private repo: Repository<Job>) {}

  async findAll(page = 1, limit = 10, type?: string, domain?: string, location?: string) {
    const where: any = { isActive: true };
    if (type && type !== 'All') where.type = type;
    if (domain && domain !== 'All') where.domain = domain;

    const [data, total] = await this.repo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit };
  }

  async search(query: string, page = 1, limit = 10) {
    const [data, total] = await this.repo.findAndCount({
      where: [
        { title: Like(`%${query}%`), isActive: true },
        { company: Like(`%${query}%`), isActive: true },
        { domain: Like(`%${query}%`), isActive: true },
      ],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit };
  }

  async findOne(id: string) {
    return this.repo.findOne({ where: { id, isActive: true } });
  }

  async create(data: Partial<Job>) {
    return this.repo.save(this.repo.create(data));
  }

  async getStats() {
    const total = await this.repo.count({ where: { isActive: true } });
    const remote = await this.repo.count({ where: { type: 'Remote', isActive: true } });
    const companies = await this.repo
      .createQueryBuilder('job')
      .select('COUNT(DISTINCT job.company)', 'count')
      .where('job.isActive = true')
      .getRawOne();
    return {
      totalJobs: total,
      remoteJobs: remote,
      companies: parseInt(companies?.count || '0'),
    };
  }

  // Seed sample jobs into DB
  async seedJobs() {
    const count = await this.repo.count();
    if (count > 0) return { message: 'Already seeded' };

    const jobs = [
      { title: 'Senior Software Engineer', company: 'TechVision India', location: 'Bangalore (Remote)', type: 'Full-time', domain: 'Engineering', salary: '₹25-40 LPA', description: 'Build scalable backend systems using Node.js and Go.' },
      { title: 'Product Designer', company: 'DesignFlow', location: 'Mumbai', type: 'Full-time', domain: 'Design', salary: '₹15-25 LPA', description: 'Create beautiful UI/UX for our SaaS platform.' },
      { title: 'Product Manager', company: 'ShopKart Global', location: 'Hyderabad (Hybrid)', type: 'Full-time', domain: 'Product', salary: '₹20-35 LPA', description: 'Drive product strategy for our marketplace platform.' },
      { title: 'ML Engineer', company: 'AetherAI', location: 'Remote', type: 'Remote', domain: 'Engineering', salary: '₹30-50 LPA', description: 'Build and deploy machine learning models at scale.' },
      { title: 'Growth Marketing Manager', company: 'StartupX', location: 'Delhi', type: 'Full-time', domain: 'Marketing', salary: '₹12-20 LPA', description: 'Drive user acquisition and growth experiments.' },
      { title: 'Frontend Developer Intern', company: 'CloudNova', location: 'Pune', type: 'Internship', domain: 'Engineering', salary: '₹25-40K/month', description: 'Build React components for our enterprise dashboard.' },
      { title: 'Data Scientist', company: 'FinanceFlow Solutions', location: 'Mumbai (Remote)', type: 'Remote', domain: 'Engineering', salary: '₹20-35 LPA', description: 'Analyze financial data and build predictive models.' },
      { title: 'DevOps Engineer', company: 'CloudNova', location: 'Remote', type: 'Remote', domain: 'Engineering', salary: '₹18-30 LPA', description: 'Manage Kubernetes clusters and CI/CD pipelines.' },
      { title: 'Business Development Manager', company: 'TechVision India', location: 'Bangalore', type: 'Full-time', domain: 'Business', salary: '₹15-25 LPA', description: 'Drive B2B sales and partnership development.' },
      { title: 'Content Writer', company: 'MediaCo', location: 'Remote', type: 'Contract', domain: 'Marketing', salary: '₹8-15 LPA', description: 'Create compelling tech content and blog posts.' },
    ];

    await this.repo.save(jobs.map(j => this.repo.create({ ...j, isActive: true })));
    return { message: `Seeded ${jobs.length} jobs` };
  }
}
