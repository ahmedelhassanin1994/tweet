import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        message: string;
        date: import("../users/user.entity").Users;
        sucess: boolean;
        genrateToken: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    addUser(user: CreateUserDto): Promise<Partial<import("../users/user.entity").Users>>;
    refreshToken(refreshTokenDto: RefreshTokenDto): Promise<any>;
}
