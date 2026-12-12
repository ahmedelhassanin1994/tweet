import { CreateProfileDto } from "src/profile/dto/create-profile.dto";
export declare class CreateUserDto {
    username?: string;
    email?: string;
    password: string;
    profile?: CreateProfileDto;
}
