import { DirectoryService, DirectoryType } from './directory.service';
export declare class DirectoryController {
    private svc;
    constructor(svc: DirectoryService);
    search(q: string, type?: DirectoryType, page?: number, limit?: number): Promise<{
        type: string;
        total: any;
        items: any;
    }>;
    stats(): Promise<{
        companies: any;
        startups: any;
        software: any;
        categories: number;
        totalEntries: number;
    }>;
}
