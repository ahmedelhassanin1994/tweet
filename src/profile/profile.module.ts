import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { Profile } from './profile.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/users/user.entity';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService],
  imports:[TypeOrmModule.forFeature([Profile,Users])]
})
export class ProfileModule {}
