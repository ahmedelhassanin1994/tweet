import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateHashtagDto } from './dto/create-hashtag.dto';
import { Hashtag } from './hashtag.entity';

@Injectable()
export class HashtagService {
  constructor(
    @InjectRepository(Hashtag)
    private repo: Repository<Hashtag>,
  ) { }

  async findOrCreateByName(createDto: CreateHashtagDto) {
    let hashtag = await this.findByName(createDto.name);
    if (!hashtag) {
      hashtag = this.repo.create(createDto);
      await this.repo.save(hashtag);
    } else {
      throw new ConflictException('Hashtag already exists');
    }
    return hashtag;

  }

  findAll() {
    return this.repo.find();
  }

  findByName(name: string) {
    return this.repo.findOne({ where: { name } });
  }

  public async findHashtagsByIds(hashtagIds: number[]) {
    const hashtags = await this.repo.find({
      where: {
        id: In(hashtagIds)
      }
    });

    if (hashtags.length === 0) {
      throw new NotFoundException('No hashtags found for the provided IDs');
    }

    if (hashtags.length !== hashtagIds.length) {
      throw new NotFoundException('Some hashtag IDs were not found');
    }

    return hashtags;
  }

  public async deletehashtag(id: number) {
    const result = await this.repo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Hashtag with ID ${id} not found`);
    }

  }

  public async softDeletehashtag(id: number) {
     const result = await this.repo.softDelete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Hashtag with ID ${id} not found`);
    }

  }


}
