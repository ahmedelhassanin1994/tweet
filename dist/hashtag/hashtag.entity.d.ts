import { Tweet } from 'src/tweet/tweet.entity';
export declare class Hashtag {
    id: number;
    name: string;
    tweets?: Tweet[];
    deleteAt?: Date;
    createdAt?: Date;
}
