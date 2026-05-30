import { BaseEntity } from '../database/base.entity';
export declare class Job extends BaseEntity {
    title: string;
    company: string;
    location: string;
    type: string;
    domain: string;
    salary: string;
    description: string;
    requirements: string;
    website: string;
    email: string;
    isVerified: boolean;
    isActive: boolean;
    expiresAt: Date;
}
