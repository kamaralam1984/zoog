import { Repository } from 'typeorm';
import { Job } from './job.entity';
export declare class JobsService {
    private repo;
    constructor(repo: Repository<Job>);
    findAll(page?: number, limit?: number, type?: string, domain?: string, location?: string): Promise<{
        data: Job[];
        total: number;
        page: number;
        limit: number;
    }>;
    search(query: string, page?: number, limit?: number): Promise<{
        data: Job[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<Job>;
    create(data: Partial<Job>): Promise<Job>;
    getStats(): Promise<{
        totalJobs: number;
        remoteJobs: number;
        companies: number;
    }>;
    seedJobs(): Promise<{
        message: string;
    }>;
}
