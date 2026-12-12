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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const user_entity_1 = require("./user.entity");
const profile_entity_1 = require("../profile/profile.entity");
const user_already_exists_exception_1 = require("../customException/user-already-exists-exception");
const config_1 = require("@nestjs/config");
const pagination_providor_1 = require("../common/pagination/pagination.providor");
let UsersService = class UsersService {
    usersRepository;
    profileRepository;
    configService;
    paginationProvider;
    constructor(usersRepository, profileRepository, configService, paginationProvider) {
        this.usersRepository = usersRepository;
        this.profileRepository = profileRepository;
        this.configService = configService;
        this.paginationProvider = paginationProvider;
    }
    async fetchUsers(paginationQuery) {
        try {
            const response = await this.paginationProvider.getPaginationQueryDto(paginationQuery, this.usersRepository);
            response.data = response.data.map(({ password, ...user }) => user);
            return response;
        }
        catch (error) {
            throw new common_1.RequestTimeoutException('an error occurred while fetching users');
        }
    }
    async getUserByid(id) {
        try {
            const user = await this.usersRepository.findOne({
                where: { id },
                relations: {
                    profile: true,
                },
            });
            if (!user) {
                throw new common_1.NotFoundException('User not found');
            }
            return user;
        }
        catch (error) {
            if (error == 'ECONNREFUSED') {
                throw new common_1.RequestTimeoutException('an error occurred while fetching user');
            }
            console.log(error);
        }
    }
    async deleteUser(id) {
        const user = await this.usersRepository.findOne({
            where: { id },
            relations: {
                profile: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        await this.usersRepository.delete(user.id);
        await this.profileRepository.delete(user.profile?.id ?? 0);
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
            const newUser = this.usersRepository.create(userDto);
            if (userDto.profile) {
                const profile = this.profileRepository.create(userDto.profile);
                newUser.profile = profile;
                profile.user = newUser;
            }
            await this.usersRepository.save(newUser);
            return newUser;
        }
        catch (error) {
            if (error?.code === 'ECONNREFUSED') {
                throw new common_1.RequestTimeoutException('An error occurred while connecting to the database');
            }
            throw error;
        }
    }
    async findUserById(id) {
        try {
            const user = await this.usersRepository.findOneBy({
                id
            });
            if (!user) {
                throw new common_1.HttpException({ message: `the user with id ${id} was not found`, status: common_1.HttpStatus.NOT_FOUND }, common_1.HttpStatus.NOT_FOUND, { description: `the user with id ${id} was not found` });
            }
            return user;
        }
        catch (error) {
            if (error?.code === 'ECONNREFUSED') {
                throw new common_1.RequestTimeoutException('An error occurred while fetching user');
            }
            if (error?.code === '23505') {
                throw new common_1.BadRequestException('An error occurred while fetching user');
            }
            throw error;
            console.log(error);
        }
    }
    async findUserByUserName(username) {
        try {
            const user = await this.usersRepository.findOneBy({
                username
            });
            if (!user) {
                throw new common_1.HttpException({ message: `the user with username ${username} was not found`, status: common_1.HttpStatus.NOT_FOUND }, common_1.HttpStatus.NOT_FOUND, { description: `the user with username ${username} was not found` });
            }
            return user;
        }
        catch (error) {
            if (error?.code === 'ECONNREFUSED') {
                throw new common_1.RequestTimeoutException('An error occurred while fetching user');
            }
            if (error?.code === '23505') {
                throw new common_1.BadRequestException('An error occurred while fetching user');
            }
            throw error;
            console.log(error);
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(user_entity_1.Users)),
    __param(1, (0, typeorm_2.InjectRepository)(profile_entity_1.Profile)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository,
        config_1.ConfigService,
        pagination_providor_1.PaginationProvidor])
], UsersService);
//# sourceMappingURL=users.service.js.map