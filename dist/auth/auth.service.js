"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const users_service_1 = require("../users/users.service");
const auth_config_1 = require("./config/auth.config");
const user_entity_1 = require("../users/user.entity");
const typeorm_2 = require("typeorm");
const user_already_exists_exception_1 = require("../customException/user-already-exists-exception");
const profile_entity_1 = require("../profile/profile.entity");
const hashing_provider_1 = require("./provider/hashing.provider");
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    usersService;
    usersRepository;
    profileRepository;
    authConfigration;
    hashingProvider;
    jwtService;
    constructor(usersService, usersRepository, profileRepository, authConfigration, hashingProvider, jwtService) {
        this.usersService = usersService;
        this.usersRepository = usersRepository;
        this.profileRepository = profileRepository;
        this.authConfigration = authConfigration;
        this.hashingProvider = hashingProvider;
        this.jwtService = jwtService;
    }
    isAuthenticated = false;
    async login(loginDto) {
        console.log(process.env.NODE_ENV || 'production');
        console.log(process.env.DB_PASSWORD || 'xxxxx');
        try {
            const user = await this.usersService.findUserByUserName(loginDto.username ?? '');
            if (!user) {
                throw new user_already_exists_exception_1.UserAlreadyExistsException('username', loginDto.username ?? '');
            }
            const isPasswordValid = await this.hashingProvider.comparePassword(loginDto.password ?? '', user.password);
            if (!isPasswordValid) {
                throw new user_already_exists_exception_1.UserAlreadyExistsException('password', loginDto.password ?? '');
            }
            this.isAuthenticated = true;
            const genrateToken = await this.genrateAccessToken(user);
            return { message: 'Login successful', date: user, sucess: true, genrateToken };
        }
        catch (error) {
            console.log(error);
            throw new common_1.RequestTimeoutException('an error occurred while logging in');
        }
    }
    async createUser(userDto) {
        try {
            const existingUserWithUsername = await this.usersRepository.findOne({
                where: [
                    { username: userDto.username },
                ],
            });
            if (existingUserWithUsername) {
                throw new user_already_exists_exception_1.UserAlreadyExistsException('username', userDto.username?.toString() ?? '');
            }
            const existingUserWithEmail = await this.usersRepository.findOne({
                where: [
                    { email: userDto.email },
                ],
            });
            if (existingUserWithEmail) {
                throw new user_already_exists_exception_1.UserAlreadyExistsException('email', userDto.email?.toString() ?? '');
            }
            const hashedPassword = await this.hashingProvider.hashPassword(userDto.password);
            const newUser = this.usersRepository.create({
                ...userDto,
                password: hashedPassword,
            });
            if (userDto.profile) {
                const profile = this.profileRepository.create(userDto.profile);
                newUser.profile = profile;
                profile.user = newUser;
            }
            const savedUser = await this.usersRepository.save(newUser);
            const result = {
                ...savedUser,
                profile: savedUser.profile
                    ? {
                        ...savedUser.profile,
                        user: undefined,
                    }
                    : undefined,
            };
            delete result.password;
            return result;
        }
        catch (error) {
            if (error?.code === 'ECONNREFUSED') {
                throw new common_1.RequestTimeoutException('An error occurred while connecting to the database');
            }
            throw error;
        }
    }
    async signToken(payload, expiresIn) {
        const signOptions = {
            secret: this.authConfigration.secret,
            expiresIn: expiresIn || this.authConfigration.expiresIn || '1h',
            audience: this.authConfigration.audience,
            issuer: this.authConfigration.issuer,
        };
        if (expiresIn !== undefined) {
            signOptions.expiresIn = expiresIn;
        }
        return this.jwtService.signAsync(payload, signOptions);
    }
    async refreshAccessToken(refreshToken) {
        try {
            const decodedToken = await this.jwtService.verifyAsync(refreshToken.refreshToken, {
                secret: this.authConfigration.secret,
                audience: this.authConfigration.audience,
                issuer: this.authConfigration.issuer,
            });
            const userId = decodedToken.sub;
            const user = await this.usersService.findUserById(userId);
            if (!user) {
                throw new Error('User not found');
            }
            return this.genrateAccessToken(user);
        }
        catch (error) {
            throw new Error('Invalid refresh token');
        }
    }
    async genrateAccessToken(user) {
        const accessToken = await this.signToken({ sub: user.id, email: user.email }, this.authConfigration.expiresIn);
        const refreshToken = await this.signToken({ sub: user.id, email: user.email }, this.authConfigration.refreshTokenExpiresIn);
        return { accessToken, refreshToken };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.Users)),
    __param(2, (0, typeorm_1.InjectRepository)(profile_entity_1.Profile)),
    __param(3, (0, common_1.Inject)(auth_config_1.authConfig.KEY)),
    __param(4, (0, common_1.Inject)(hashing_provider_1.HashingProvider)),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        typeorm_2.Repository,
        typeorm_2.Repository, void 0, hashing_provider_1.HashingProvider,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map