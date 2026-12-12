import { IsArray, IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class CreateTweetDto {

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  text!: string;

  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsArray()
  hashtags?:number[];

}
