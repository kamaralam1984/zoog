import { Repository } from 'typeorm';
import { Business } from './business.entity';
export declare class BusinessService {
    private repo;
    constructor(repo: Repository<Business>);
    findAll(page?: number, limit?: number, industry?: string, search?: string): Promise<{
        data: Business[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<Business>;
    create(data: Partial<Business>): Promise<Business>;
    search(query: string, page?: number, limit?: number): Promise<{
        data: Business[];
        total: number;
        page: number;
        limit: number;
    }>;
    getAnalytics(): Promise<{
        total: number;
        industries: {
            industry: any;
            count: number;
            avgRating: number;
        }[];
    }>;
    getTopRankings(limit?: number): Promise<{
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
    getCompetitors(id: string, limit?: number): Promise<Business[]>;
}
