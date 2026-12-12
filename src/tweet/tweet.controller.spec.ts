import { Test, TestingModule } from '@nestjs/testing';
import { TweetController } from './tweet.controller';
import { TweetService } from './tweet.service';

describe('TweetController', () => {
  let controller: TweetController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TweetController],
      providers: [{ provide: TweetService, useValue: {} }],
    }).compile();

    controller = module.get<TweetController>(TweetController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
