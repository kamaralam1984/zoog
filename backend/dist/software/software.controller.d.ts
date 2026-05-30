import { SoftwareService } from './software.service';
export declare class SoftwareController {
    private svc;
    constructor(svc: SoftwareService);
    findAll(page?: number, limit?: number, cat?: string, type?: string): Promise<{
        data: import("./software.entity").Software[];
        total: number;
        page: number;
        limit: number;
    }>;
    search(q: string, page?: number): Promise<{
        data: import("./software.entity").Software[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<import("./software.entity").Software>;
    create(body: any): Promise<import("./software.entity").Software>;
}
