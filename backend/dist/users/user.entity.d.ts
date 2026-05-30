import { BaseEntity } from '../database/base.entity';
export declare enum UserRole {
    USER = "user",
    ADMIN = "admin",
    BUSINESS = "business"
}
export declare class User extends BaseEntity {
    email: string;
    name: string;
    avatar: string;
    role: UserRole;
    password: string;
    isActive: boolean;
    isVerified: boolean;
    refreshToken: string;
    hashPassword(): Promise<void>;
    comparePassword(plain: string): Promise<boolean>;
}
