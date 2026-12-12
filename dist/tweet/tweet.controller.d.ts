import { CreateTweetDto } from './dto/create-tweet.dto';
import { TweetService } from './tweet.service';
import { UpdateTweetDto } from './dto/update_tweet.dto';
import { PaginationQueryDto } from 'src/common/pagination/dto/pagination-query.dto';
export declare class TweetController {
    private readonly tweetService;
    constructor(tweetService: TweetService);
    getTweetsByIdUser(paginationQuery: PaginationQueryDto, id: number): Promise<{
        data: import("./tweet.entity").Tweet[];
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
    addTweet(createTweetDto: CreateTweetDto, userId: any): Promise<import("./tweet.entity").Tweet>;
    updateTweet(updateTweetDto: UpdateTweetDto, userId: any): Promise<import("./tweet.entity").Tweet>;
    deleteTweet(id: number): Promise<void>;
}
