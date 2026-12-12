import { PartialType } from "@nestjs/mapped-types";
import { IsArray, IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";
import { CreateTweetDto } from "./create-tweet.dto";

export class UpdateTweetDto extends PartialType(CreateTweetDto) {

    @IsInt()
    @IsNotEmpty()
    id?: number;

}
