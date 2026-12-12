import { Controller, Delete, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {

    constructor(private profileService: ProfileService) {

    }

    @Get(':id')
    public async getProfile(@Param('id', ParseIntPipe) id: number) {
        return this.profileService.getProfile(id);

    }

    @Delete(':id')
    public async deleteProfile(@Param('id', ParseIntPipe) id: number) {
        return this.profileService.deleteProfile(id);
    }

}