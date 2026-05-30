import { BaseEntity } from '../database/base.entity';
export declare class Software extends BaseEntity {
    name: string;
    description: string;
    category: string;
    type: string;
    rating: number;
    downloads: string;
    website: string;
    github: string;
    isVerified: boolean;
    isActive: boolean;
}
