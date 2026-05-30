import { BaseEntity } from '../database/base.entity';
export declare class Business extends BaseEntity {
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
}
