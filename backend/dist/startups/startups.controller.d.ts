import { StartupsService } from './startups.service';
export declare class StartupsController {
    private svc;
    constructor(svc: StartupsService);
    findAll(page?: number, limit?: number, sector?: string, stage?: string): Promise<{
        data: import("./startup.entity").Startup[];
        total: number;
        page: number;
        limit: number;
    }>;
    search(q: string, page?: number): Promise<{
        data: import("./startup.entity").Startup[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<import("./startup.entity").Startup>;
    create(body: any): Promise<import("./startup.entity").Startup>;
}
