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
exports.HashtagController = void 0;
const common_1 = require("@nestjs/common");
const hashtag_service_1 = require("./hashtag.service");
const create_hashtag_dto_1 = require("./dto/create-hashtag.dto");
let HashtagController = class HashtagController {
    svc;
    constructor(svc) {
        this.svc = svc;
    }
    getAll() {
        return this.svc.findAll();
    }
    create(CreateHashtagDto) {
        return this.svc.findOrCreateByName(CreateHashtagDto);
    }
    delete(id) {
        return this.svc.deletehashtag(id);
    }
    softDeletehashtag(id) {
        return this.svc.softDeletehashtag(id);
    }
};
exports.HashtagController = HashtagController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HashtagController.prototype, "getAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_hashtag_dto_1.CreateHashtagDto]),
    __metadata("design:returntype", void 0)
], HashtagController.prototype, "create", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], HashtagController.prototype, "delete", null);
__decorate([
    (0, common_1.Delete)('soft-delete/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], HashtagController.prototype, "softDeletehashtag", null);
exports.HashtagController = HashtagController = __decorate([
    (0, common_1.Controller)('hashtags'),
    __metadata("design:paramtypes", [hashtag_service_1.HashtagService])
], HashtagController);
//# sourceMappingURL=hashtag.controller.js.map