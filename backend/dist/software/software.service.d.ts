import { Repository } from 'typeorm';
import { Software } from './software.entity';
export declare class SoftwareService {
    private repo;
    constructor(repo: Repository<Software>);
    findAll(page?: number, limit?: number, category?: string, type?: string): Promise<{
        data: Software[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<Software>;
    create(data: Partial<Software>): Promise<Software>;
    search(query: string, page?: number, limit?: number): Promise<{
        data: Software[];
        total: number;
        page: number;
        limit: number;
    }>;
}
