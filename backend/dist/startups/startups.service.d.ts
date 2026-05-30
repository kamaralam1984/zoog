import { Repository } from 'typeorm';
import { Startup } from './startup.entity';
export declare class StartupsService {
    private repo;
    constructor(repo: Repository<Startup>);
    findAll(page?: number, limit?: number, sector?: string, stage?: string): Promise<{
        data: Startup[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<Startup>;
    create(data: Partial<Startup>): Promise<Startup>;
    search(query: string, page?: number, limit?: number): Promise<{
        data: Startup[];
        total: number;
        page: number;
        limit: number;
    }>;
}
