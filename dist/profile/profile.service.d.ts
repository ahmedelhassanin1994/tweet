import { Profile } from './profile.entity';
import { Repository } from 'typeorm';
export declare class ProfileService {
    private readonly profileRepository;
    constructor(profileRepository: Repository<Profile>);
    getProfile(id: number): Promise<Profile>;
    deleteProfile(userId: number): Promise<void>;
}
