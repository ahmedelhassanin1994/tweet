import { CreateTweetDto } from "./create-tweet.dto";
declare const UpdateTweetDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateTweetDto>>;
export declare class UpdateTweetDto extends UpdateTweetDto_base {
    id?: number;
}
export {};
