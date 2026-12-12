import { IsBoolean, IsDate, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Max, maxLength, MaxLength, Min, minLength, MinLength } from "class-validator";
import { CreateProfileDto } from "src/profile/dto/create-profile.dto";

export class CreateUserDto {


    @IsString()
    @IsNotEmpty()
    @MinLength(3, { message: 'Username must be at least 3 characters long' })
    @MaxLength(24, { message: 'Username must be less than 24 characters long' })
    username?: string;

    @IsOptional()
    @IsEmail()
    @IsString({ message: 'Email must be a string' })
    email?: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    password!: string;


    @IsOptional()
    profile?: CreateProfileDto;

}