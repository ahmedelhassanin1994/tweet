import { Repository } from "typeorm";
import { Tweet } from "./tweet.entity";
import { CreateTweetDto } from "./dto/create-tweet.dto";
import { UsersService } from "src/users/users.service";
import { HashtagService } from "src/hashtag/hashtag.service";
import { UpdateTweetDto } from "./dto/update_tweet.dto";
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";
import { PaginationProvidor } from "src/common/pagination/pagination.providor";
import { ActiveUserType } from "src/auth/interfaces/active-user-type.interfaces";
export declare class TweetService {
    private readonly tweetRepository;
    private readonly userService;
    private readonly hashtagService;
    private readonly paginationProvider;
    constructor(tweetRepository: Repository<Tweet>, userService: UsersService, hashtagService: HashtagService, paginationProvider: PaginationProvidor);
    getTweetsByIdUser(paginationQuery: PaginationQueryDto, userId: number): Promise<{
        data: Tweet[];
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
    getTweetById(id: number): Promise<Tweet>;
    createTweet(createTweetDto: CreateTweetDto, activeUser: ActiveUserType): Promise<Tweet>;
    updateTweet(updateData: UpdateTweetDto, activeUser: ActiveUserType): Promise<Tweet>;
    deleteTweet(id: number): Promise<void>;
}
