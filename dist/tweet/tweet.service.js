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
exports.TweetService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tweet_entity_1 = require("./tweet.entity");
const users_service_1 = require("../users/users.service");
const hashtag_service_1 = require("../hashtag/hashtag.service");
const pagination_providor_1 = require("../common/pagination/pagination.providor");
let TweetService = class TweetService {
    tweetRepository;
    userService;
    hashtagService;
    paginationProvider;
    constructor(tweetRepository, userService, hashtagService, paginationProvider) {
        this.tweetRepository = tweetRepository;
        this.userService = userService;
        this.hashtagService = hashtagService;
        this.paginationProvider = paginationProvider;
    }
    async getTweetsByIdUser(paginationQuery, userId) {
        const user = await this.userService.findUserById(userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const page = paginationQuery.page ?? 1;
        const limit = paginationQuery.limit ?? 10;
        const skip = (page - 1) * limit;
        const findOptions = {
            skip,
            take: limit,
            relations: {
                user: true,
            },
            order: { date: 'DESC' },
        };
        if (userId) {
            findOptions.where = { ...findOptions.where, user: { id: userId } };
        }
        return this.paginationProvider.getPaginationQueryDto(paginationQuery, this.tweetRepository, { user: { id: userId } });
    }
    async getTweetById(id) {
        const tweet = await this.tweetRepository.findOne({
            where: { id },
            relations: { user: true },
        });
        if (!tweet) {
            throw new common_1.NotFoundException('Tweet not found');
        }
        return tweet;
    }
    async createTweet(createTweetDto, activeUser) {
        let user = undefined;
        let hashtags = [];
        try {
            user = await this.userService.findUserById(activeUser.sub);
            if (!user) {
                throw new common_1.NotFoundException('User not found');
            }
            hashtags = await this.hashtagService.findHashtagsByIds(createTweetDto.hashtags ?? []);
        }
        catch (error) {
            throw error;
        }
        console.log(createTweetDto.hashtags, hashtags);
        if (createTweetDto.hashtags?.length !== hashtags.length) {
            throw new common_1.BadRequestException();
        }
        const tweet = this.tweetRepository.create({
            ...createTweetDto,
            user,
            hashtags
        });
        try {
            return await this.tweetRepository.save(tweet);
        }
        catch (error) {
            throw error;
        }
    }
    async updateTweet(updateData, activeUser) {
        try {
            const tweet = await this.tweetRepository.findOneBy({
                id: updateData.id,
            });
            if (!tweet) {
                throw new common_1.NotFoundException('Tweet not found');
            }
            if (updateData.text !== undefined) {
                tweet.text = updateData.text;
            }
            if (updateData.hashtags !== undefined) {
                const hashtags = await this.hashtagService.findHashtagsByIds(updateData.hashtags);
                tweet.hashtags = hashtags;
            }
            return await this.tweetRepository.save(tweet);
        }
        catch (error) {
            console.error('Error updating tweet:', error);
            throw error;
        }
    }
    async deleteTweet(id) {
        const tweet = await this.tweetRepository.findOneBy({ id });
        if (!tweet) {
            throw new common_1.NotFoundException('Tweet not found');
        }
        await this.tweetRepository.delete(id);
    }
};
exports.TweetService = TweetService;
exports.TweetService = TweetService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(tweet_entity_1.Tweet)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        users_service_1.UsersService,
        hashtag_service_1.HashtagService,
        pagination_providor_1.PaginationProvidor])
], TweetService);
//# sourceMappingURL=tweet.service.js.map