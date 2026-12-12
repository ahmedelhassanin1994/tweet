import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";
declare class getTweetDto {
    startDate?: Date;
    endDate?: Date;
}
declare const getTweetQueryDto_base: import("@nestjs/mapped-types").MappedType<PaginationQueryDto & getTweetDto>;
export declare class getTweetQueryDto extends getTweetQueryDto_base {
}
export {};
