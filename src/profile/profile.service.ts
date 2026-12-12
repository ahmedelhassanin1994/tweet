import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { Repository } from 'typeorm';
import { Users } from 'src/users/user.entity';

@Injectable()
export class ProfileService {

    constructor(
         @InjectRepository(Profile)
        private readonly profileRepository: Repository<Profile>,
      ) {}

      public async getProfile(id: number) {
        const profile = await this.profileRepository.findOne({ where: { id }, relations: { user: true } });
        if (!profile) {
          throw new NotFoundException('Profile not found');
        }
        return profile;
      }

      public async deleteProfile(userId: number) {

        const profile = await this.profileRepository.findOne({ where: { user: { id: userId } } });
        if (!profile) {
          throw new NotFoundException('Profile not found');
        }
        await this.profileRepository.delete(profile.id);
      }


}
