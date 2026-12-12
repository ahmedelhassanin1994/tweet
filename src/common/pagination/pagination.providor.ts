
import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { FindManyOptions, FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';

@Injectable()
export class PaginationProvidor {

    constructor(
        @Inject(REQUEST) private readonly request: Request,
    ) {}

    public async getPaginationQueryDto<T extends ObjectLiteral>(
        paginationQuery: PaginationQueryDto,
        repository: Repository<T>,
        where?: FindOptionsWhere<T>,
    ) {
        const page = paginationQuery.page ?? 1;
        const limit = paginationQuery.limit ?? 10;
        const skip = (page - 1) * limit;
        const findOptions: FindManyOptions<T> = {
            skip,
            take: limit,
            where,
        };

        if (where) {
            findOptions.where = { ...findOptions.where, ...where };
        }

        const result = await repository.find(findOptions);
        const totalItems = await repository.count(findOptions);
        const baseUrl = `${this.request.protocol}://${this.request.get('host')}${this.request.baseUrl}`;
        const response = {
            data: result,
            meta: {
                itemperPage: limit,
                totalItems,
                currentPage: page,
                totalPages: Math.ceil(totalItems / limit),
            },
            links: {
                first: `${baseUrl}?page=1&limit=${limit}`,
                last: `${baseUrl}?page=${Math.ceil(totalItems / limit)}&limit=${limit}`,
                next: `${baseUrl}?page=${page + 1}&limit=${limit}`,
                prev: `${baseUrl}?page=${page - 1}&limit=${limit}`,
            },
        };
        return response;
    }

}