import { Module } from '@nestjs/common';
import { PaginationProvidor } from './pagination.providor';

@Module({
    providers: [PaginationProvidor],
    exports: [PaginationProvidor],
})
export class PaginationModule {}
