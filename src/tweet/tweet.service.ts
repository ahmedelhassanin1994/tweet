import { BadRequestException, Injectable, NotFoundException, Patch } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Tweet } from "./tweet.entity";
import { CreateTweetDto } from "./dto/create-tweet.dto";
import { Users } from "src/users/user.entity";
import { UsersService } from "src/users/users.service";
import { HashtagService } from "src/hashtag/hashtag.service";
import { UpdateTweetDto } from "./dto/update_tweet.dto";
import path from "path";
import { error } from "console";
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";
import { PaginationProvidor } from "src/common/pagination/pagination.providor";
import { ActiveUserType } from "src/auth/interfaces/active-user-type.interfaces";

@Injectable()
export class TweetService {
  constructor(
    @InjectRepository(Tweet)
    private readonly tweetRepository: Repository<Tweet>,
    private readonly userService: UsersService,
    private readonly hashtagService: HashtagService,
    private readonly paginationProvider: PaginationProvidor
  ) { }

  async getTweetsByIdUser(paginationQuery: PaginationQueryDto, userId: number) {
    const user = await this.userService.findUserById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const page = paginationQuery.page ?? 1;
    const limit = paginationQuery.limit ?? 10;
    const skip = (page - 1) * limit;
    const findOptions: any = {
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

  async getTweetById(id: number) {

    const tweet = await this.tweetRepository.findOne({
      where: { id },
      relations: { user: true },
    });
    if (!tweet) {
      throw new NotFoundException('Tweet not found');
    }
    return tweet;
  }

  async createTweet(createTweetDto: CreateTweetDto, activeUser: ActiveUserType) {
    let user: Users | undefined = undefined;
    let hashtags: any[] = [];
    try {
      user = await this.userService.findUserById(activeUser.sub);
      if (!user) {
        throw new NotFoundException('User not found');
      }

      // fetch all hashtags by these ids
      hashtags = await this.hashtagService.findHashtagsByIds(createTweetDto.hashtags ?? []);
    } catch (error) {
      throw error; // important
    }

    console.log(createTweetDto.hashtags, hashtags);
    if (createTweetDto.hashtags?.length !== hashtags.length) {
      throw new BadRequestException();

    }

    const tweet = this.tweetRepository.create({
      ...createTweetDto,
      user,
      hashtags
    });

    try {
     return await this.tweetRepository.save(tweet);
    } catch (error) {
      throw error; // important
    }

  }



  public async updateTweet(updateData: UpdateTweetDto, activeUser: ActiveUserType) {
    try {
      const tweet = await this.tweetRepository.findOneBy({
        id: updateData.id,
      });

      if (!tweet) {
        throw new NotFoundException('Tweet not found');
      }

      if (updateData.text !== undefined) {
        tweet.text = updateData.text;
      }

      if (updateData.hashtags !== undefined) {
        const hashtags = await this.hashtagService.findHashtagsByIds(
          updateData.hashtags,
        );

        tweet.hashtags = hashtags;
      }

      return await this.tweetRepository.save(tweet);
    } catch (error) {
      console.error('Error updating tweet:', error);

      throw error; // important
    }
  }
  public async deleteTweet(id: number) {
    const tweet = await this.tweetRepository.findOneBy({ id });
    if (!tweet) {
      throw new NotFoundException('Tweet not found');
    }
    await this.tweetRepository.delete(id);
  }


}
