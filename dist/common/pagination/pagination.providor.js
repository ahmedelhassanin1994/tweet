"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginationProvidor = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
let PaginationProvidor = class PaginationProvidor {
    request;
    constructor(request) {
        this.request = request;
    }
    async getPaginationQueryDto(paginationQuery, repository, where) {
        const page = paginationQuery.page ?? 1;
        const limit = paginationQuery.limit ?? 10;
        const skip = (page - 1) * limit;
        const findOptions = {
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
};
exports.PaginationProvidor = PaginationProvidor;
exports.PaginationProvidor = PaginationProvidor = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(core_1.REQUEST)),
    __metadata("design:paramtypes", [Object])
], PaginationProvidor);
//# sourceMappingURL=pagination.providor.js.map