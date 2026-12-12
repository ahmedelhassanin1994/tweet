import { Profile } from "src/profile/profile.entity";
import { Tweet } from "src/tweet/tweet.entity";
export declare class Users {
    id: number;
    username?: string;
    email?: string;
    password: string;
    profile?: Profile;
    tweets?: Tweet[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
}
