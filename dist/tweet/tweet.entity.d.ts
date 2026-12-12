import { Users } from "src/users/user.entity";
import { Hashtag } from 'src/hashtag/hashtag.entity';
export declare class Tweet {
    id: number;
    text?: string;
    image?: string;
    date?: Date;
    createdAt?: Date;
    updateAt?: Date;
    user: Users;
    hashtags?: Hashtag[];
}
