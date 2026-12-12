import { Tweet } from "src/tweet/tweet.entity";
import { Users } from "src/users/user.entity";
export declare class Profile {
    id: number;
    firstName?: string;
    lastName?: string;
    gender?: string;
    dateOfBirth?: Date;
    bio?: string;
    profilePictureUrl?: string;
    user?: Users;
    tweets?: Tweet[];
}
