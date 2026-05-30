import { BaseEntity } from '../database/base.entity';
export declare class Startup extends BaseEntity {
    name: string;
    description: string;
    sector: string;
    stage: string;
    funding: string;
    location: string;
    website: string;
    founded: number;
    teamSize: number;
    isVerified: boolean;
    isActive: boolean;
}
