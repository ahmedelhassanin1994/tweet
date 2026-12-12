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
exports.TweetController = void 0;
const common_1 = require("@nestjs/common");
const create_tweet_dto_1 = require("./dto/create-tweet.dto");
const tweet_service_1 = require("./tweet.service");
const update_tweet_dto_1 = require("./dto/update_tweet.dto");
const pagination_query_dto_1 = require("../common/pagination/dto/pagination-query.dto");
const active_user_decorators_1 = require("../auth/decorators/active-user.decorators");
let TweetController = class TweetController {
    tweetService;
    constructor(tweetService) {
        this.tweetService = tweetService;
    }
    getTweetsByIdUser(paginationQuery, id) {
        console.log('page:', paginationQuery);
        console.log('limit:', paginationQuery);
        return this.tweetService.getTweetsByIdUser(paginationQuery, id);
    }
    addTweet(createTweetDto, userId) {
        console.log('ActiveUser:', userId);
        return this.tweetService.createTweet(createTweetDto, userId);
    }
    updateTweet(updateTweetDto, userId) {
        return this.tweetService.updateTweet({ ...updateTweetDto, }, userId);
    }
    deleteTweet(id) {
        return this.tweetService.deleteTweet(id);
    }
};
exports.TweetController = TweetController;
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_query_dto_1.PaginationQueryDto, Number]),
    __metadata("design:returntype", void 0)
], TweetController.prototype, "getTweetsByIdUser", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new common_1.ValidationPipe())),
    __param(1, (0, active_user_decorators_1.ActiveUser)('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tweet_dto_1.CreateTweetDto, Object]),
    __metadata("design:returntype", void 0)
], TweetController.prototype, "addTweet", null);
__decorate([
    (0, common_1.Patch)(),
    __param(0, (0, common_1.Body)(new common_1.ValidationPipe())),
    __param(1, (0, active_user_decorators_1.ActiveUser)('sub')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_tweet_dto_1.UpdateTweetDto, Object]),
    __metadata("design:returntype", void 0)
], TweetController.prototype, "updateTweet", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TweetController.prototype, "deleteTweet", null);
exports.TweetController = TweetController = __decorate([
    (0, common_1.Controller)('tweet'),
    __metadata("design:paramtypes", [tweet_service_1.TweetService])
], TweetController);
//# sourceMappingURL=tweet.controller.js.map