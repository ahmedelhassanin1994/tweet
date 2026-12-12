import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TweetController } from './tweet.controller';
import { TweetService } from './tweet.service';
import { Tweet } from './tweet.entity';
import { Users } from 'src/users/user.entity';
import { UserModule } from 'src/users/users.module';
import { Hashtag } from 'src/hashtag/hashtag.entity';
import { HashtagModule } from 'src/hashtag/hashtag.module';
import { PaginationModule } from 'src/common/pagination/pagination.module';

@Module({
  imports: [
    UserModule,
    HashtagModule,
    TypeOrmModule.forFeature([Tweet, Hashtag]),
    PaginationModule,
  ],
  controllers: [TweetController],
  providers: [TweetService],
})
export class TweetModule {}
