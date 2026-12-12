import type { Request } from 'express';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';
export declare class PaginationProvidor {
    private readonly request;
    constructor(request: Request);
    getPaginationQueryDto<T extends ObjectLiteral>(paginationQuery: PaginationQueryDto, repository: Repository<T>, where?: FindOptionsWhere<T>): Promise<{
        data: T[];
        meta: {
            itemperPage: number;
            totalItems: number;
            currentPage: number;
            totalPages: number;
        };
        links: {
            first: string;
            last: string;
            next: string;
            prev: string;
        };
    }>;
}
