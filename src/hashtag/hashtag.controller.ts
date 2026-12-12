import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { HashtagService } from './hashtag.service';
import { CreateHashtagDto } from './dto/create-hashtag.dto';

@Controller('hashtags')
export class HashtagController {
  constructor(private readonly svc: HashtagService) {}

  @Get()
  getAll() {
    return this.svc.findAll();
  }

  @Post()
  create(@Body() CreateHashtagDto: CreateHashtagDto) {
    return this.svc.findOrCreateByName(CreateHashtagDto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.svc.deletehashtag(id);
  }


  @Delete('soft-delete/:id')
  softDeletehashtag(@Param('id', ParseIntPipe) id: number) {
    return this.svc.softDeletehashtag(id);
  }
}
