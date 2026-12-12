import { Repository } from "typeorm";
import { CreateUserDto } from "./dto/create-user.dto";
import { Users } from "./user.entity";
import { Profile } from "src/profile/profile.entity";
import { ConfigService } from "@nestjs/config";
import { PaginationProvidor } from "src/common/pagination/pagination.providor";
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";
export declare class UsersService {
    private readonly usersRepository;
    private readonly profileRepository;
    private readonly configService;
    private readonly paginationProvider;
    constructor(usersRepository: Repository<Users>, profileRepository: Repository<Profile>, configService: ConfigService, paginationProvider: PaginationProvidor);
    fetchUsers(paginationQuery: PaginationQueryDto): Promise<any>;
    getUserByid(id: number): Promise<Users | undefined>;
    deleteUser(id: number): Promise<void>;
    createUser(userDto: CreateUserDto): Promise<Users>;
    findUserById(id: number): Promise<Users>;
    findUserByUserName(username: string): Promise<Users>;
}
