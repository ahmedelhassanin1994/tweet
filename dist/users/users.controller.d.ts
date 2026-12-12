import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getUsers(paginationQuery: PaginationQueryDto): Promise<any>;
    getUserProfile(id: number): Promise<import("./user.entity").Users>;
    addUser(user: CreateUserDto): Promise<import("./user.entity").Users>;
    deleteUser(id: number): Promise<void>;
}
