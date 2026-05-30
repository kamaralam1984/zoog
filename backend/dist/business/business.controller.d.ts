import { BusinessService } from './business.service';
export declare class BusinessController {
    private svc;
    constructor(svc: BusinessService);
    findAll(page?: number, limit?: number, industry?: string, search?: string): Promise<{
        data: import("./business.entity").Business[];
        total: number;
        page: number;
        limit: number;
    }>;
    search(q: string, page?: number, limit?: number): Promise<{
        data: import("./business.entity").Business[];
        total: number;
        page: number;
        limit: number;
    }>;
    analytics(): Promise<{
        total: number;
        industries: {
            industry: any;
            count: number;
            avgRating: number;
        }[];
    }>;
    rankings(limit?: number): Promise<{
        name: string;
        description: string;
        industry: string;
        location: string;
        website: string;
        email: string;
        phone: string;
        rating: number;
        employees: string;
        founded: number;
        isVerified: boolean;
        isActive: boolean;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rank: number;
    }[]>;
    competitors(id: string, limit?: number): Promise<import("./business.entity").Business[]>;
    findOne(id: string): Promise<import("./business.entity").Business>;
    create(body: any): Promise<import("./business.entity").Business>;
}
