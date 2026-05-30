import { AuthService } from './auth.service';
import { ConfigService } from '@nestjs/config';
declare class RegisterDto {
    email: string;
    password: string;
    name: string;
}
declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthController {
    private authService;
    private config;
    constructor(authService: AuthService, config: ConfigService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: import("../users/user.entity").UserRole;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: import("../users/user.entity").UserRole;
        };
    }>;
    me(req: any): any;
    logout(req: any): Promise<{
        message: string;
    }>;
    googleAuth(): void;
    googleCallback(req: any, res: any): void;
}
export {};
