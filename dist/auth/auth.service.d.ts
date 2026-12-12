import { UsersService } from '../users/users.service';
import type { ConfigType } from '@nestjs/config';
import { authConfig } from './config/auth.config';
import { Users } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { Profile } from 'src/profile/profile.entity';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { HashingProvider } from './provider/hashing.provider';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly usersService;
    private readonly usersRepository;
    private readonly profileRepository;
    private readonly authConfigration;
    private readonly hashingProvider;
    private readonly jwtService;
    constructor(usersService: UsersService, usersRepository: Repository<Users>, profileRepository: Repository<Profile>, authConfigration: ConfigType<typeof authConfig>, hashingProvider: HashingProvider, jwtService: JwtService);
    isAuthenticated: boolean;
    login(loginDto: LoginDto): Promise<{
        message: string;
        date: Users;
        sucess: boolean;
        genrateToken: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    createUser(userDto: CreateUserDto): Promise<Partial<Users>>;
    signToken(payload: any, expiresIn?: number | string): Promise<string>;
    private refreshAccessToken;
    private genrateAccessToken;
}
