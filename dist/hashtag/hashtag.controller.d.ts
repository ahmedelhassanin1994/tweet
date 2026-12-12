import { HashtagService } from './hashtag.service';
import { CreateHashtagDto } from './dto/create-hashtag.dto';
export declare class HashtagController {
    private readonly svc;
    constructor(svc: HashtagService);
    getAll(): Promise<import("./hashtag.entity").Hashtag[]>;
    create(CreateHashtagDto: CreateHashtagDto): Promise<import("./hashtag.entity").Hashtag>;
    delete(id: number): Promise<void>;
    softDeletehashtag(id: number): Promise<void>;
}
