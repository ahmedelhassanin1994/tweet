import { IsDate, IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";


export class CreateProfileDto {

    @IsOptional()
    @MinLength(3, { message: 'Last Name must be at least 3 characters long' })
    @MaxLength(24, { message: 'Last Name must be less than 24 characters long' })
    @IsString({ message: 'Last Name must be a string' })
    lastName?: string;


    @IsOptional()
    @MinLength(3, { message: 'First Name must be at least 3 characters long' })
    @MaxLength(24, { message: 'First Name must be less than 24 characters long' })
    @IsString({ message: 'First Name must be a string' })
    firstName?: string;


    @IsString()
    @IsOptional()
    @MaxLength(24,)
    gender?: string;

    @IsOptional()
    @IsDate()
    dateOfBirth?: Date;

    @IsOptional()
    @IsString()
    bio?: string;

    @IsOptional()
    @IsString()
    profilePictureUrl?: string;

    

}