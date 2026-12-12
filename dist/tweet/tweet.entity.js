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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tweet = void 0;
const user_entity_1 = require("../users/user.entity");
const hashtag_entity_1 = require("../hashtag/hashtag.entity");
const typeorm_1 = require("typeorm");
let Tweet = class Tweet {
    id;
    text;
    image;
    date;
    createdAt;
    updateAt;
    user;
    hashtags;
};
exports.Tweet = Tweet;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Tweet.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Tweet.prototype, "text", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Tweet.prototype, "image", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Tweet.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Tweet.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Tweet.prototype, "updateAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.Users, user => user.tweets, { nullable: false, onDelete: 'CASCADE', eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.Users)
], Tweet.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => hashtag_entity_1.Hashtag, (hashtag) => hashtag.tweets, { cascade: true, eager: true }),
    (0, typeorm_1.JoinTable)({ name: 'tweet_hashtags' }),
    __metadata("design:type", Array)
], Tweet.prototype, "hashtags", void 0);
exports.Tweet = Tweet = __decorate([
    (0, typeorm_1.Entity)()
], Tweet);
//# sourceMappingURL=tweet.entity.js.map