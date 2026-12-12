"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TweetModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const tweet_controller_1 = require("./tweet.controller");
const tweet_service_1 = require("./tweet.service");
const tweet_entity_1 = require("./tweet.entity");
const users_module_1 = require("../users/users.module");
const hashtag_entity_1 = require("../hashtag/hashtag.entity");
const hashtag_module_1 = require("../hashtag/hashtag.module");
const pagination_module_1 = require("../common/pagination/pagination.module");
let TweetModule = class TweetModule {
};
exports.TweetModule = TweetModule;
exports.TweetModule = TweetModule = __decorate([
    (0, common_1.Module)({
        imports: [
            users_module_1.UserModule,
            hashtag_module_1.HashtagModule,
            typeorm_1.TypeOrmModule.forFeature([tweet_entity_1.Tweet, hashtag_entity_1.Hashtag]),
            pagination_module_1.PaginationModule,
        ],
        controllers: [tweet_controller_1.TweetController],
        providers: [tweet_service_1.TweetService],
    })
], TweetModule);
//# sourceMappingURL=tweet.module.js.map