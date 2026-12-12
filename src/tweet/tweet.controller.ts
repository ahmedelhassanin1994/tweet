import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, ValidationPipe } from '@nestjs/common';
import { DefaultValuePipe } from '@nestjs/common';
import { CreateTweetDto } from './dto/create-tweet.dto';
import { TweetService } from './tweet.service';
import path from 'path';
import { UpdateTweetDto } from './dto/update_tweet.dto';
import { PaginationQueryDto } from 'src/common/pagination/dto/pagination-query.dto';
import { ActiveUser } from 'src/auth/decorators/active-user.decorators';
import { ActiveUserType } from 'src/auth/interfaces/active-user-type.interfaces';

@Controller('tweet')
export class TweetController {
  constructor(private readonly tweetService: TweetService) {}

  @Get(':id')
  getTweetsByIdUser(
    @Query() paginationQuery: PaginationQueryDto,
   @Param('id', ParseIntPipe) id: number
  ) {

    console.log('page:', paginationQuery);
    console.log('limit:', paginationQuery);
    return this.tweetService.getTweetsByIdUser(paginationQuery, id);
  }

  // @Get(':id')
  // getTweet(@Param('id', ParseIntPipe) id: number) {
  //   return this.tweetService.getTweetById(id);
  // }

  @Post()
  addTweet(@Body(new ValidationPipe()) createTweetDto: CreateTweetDto, @ActiveUser('sub') userId) {
    console.log('ActiveUser:', userId);
    return this.tweetService.createTweet(createTweetDto,userId);
  }

  @Patch()
  updateTweet( @Body(new ValidationPipe()) updateTweetDto: UpdateTweetDto, @ActiveUser('sub') userId
  ) {
    return this.tweetService.updateTweet({ ...updateTweetDto,},userId);
  }

  @Delete(':id')
  deleteTweet(@Param('id', ParseIntPipe) id: number) {
    return this.tweetService.deleteTweet(id);
  }
  
}
