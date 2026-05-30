import { BusinessType } from '../types/search.type';
export declare class BusinessResolver {
    businesses(industry?: string, page?: number, limit?: number): Promise<BusinessType[]>;
    topBusinesses(limit?: number): Promise<BusinessType[]>;
}
