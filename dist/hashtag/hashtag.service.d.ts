import { Repository } from 'typeorm';
import { CreateHashtagDto } from './dto/create-hashtag.dto';
import { Hashtag } from './hashtag.entity';
export declare class HashtagService {
    private repo;
    constructor(repo: Repository<Hashtag>);
    findOrCreateByName(createDto: CreateHashtagDto): Promise<Hashtag>;
    findAll(): Promise<Hashtag[]>;
    findByName(name: string): Promise<Hashtag | null>;
    findHashtagsByIds(hashtagIds: number[]): Promise<Hashtag[]>;
    deletehashtag(id: number): Promise<void>;
    softDeletehashtag(id: number): Promise<void>;
}
