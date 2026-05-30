import { JobsService } from './jobs.service';
export declare class JobsController {
    private svc;
    constructor(svc: JobsService);
    findAll(page?: number, limit?: number, type?: string, domain?: string, location?: string): Promise<{
        data: import("./job.entity").Job[];
        total: number;
        page: number;
        limit: number;
    }>;
    search(q: string, page?: number, limit?: number): Promise<{
        data: import("./job.entity").Job[];
        total: number;
        page: number;
        limit: number;
    }>;
    stats(): Promise<{
        totalJobs: number;
        remoteJobs: number;
        companies: number;
    }>;
    seed(): Promise<{
        message: string;
    }>;
    findOne(id: string): Promise<import("./job.entity").Job>;
    create(body: any): Promise<import("./job.entity").Job>;
}
