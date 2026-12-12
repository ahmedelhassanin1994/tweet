import { Tweet } from "src/tweet/tweet.entity";
import { Users } from "src/users/user.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Profile {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 100, nullable: true })
    firstName?: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    lastName?: string;


    @Column({ type: 'varchar', length: 10, nullable: true })
    gender?: string;

    @Column({ type: 'timestamp', nullable: true })
    dateOfBirth?: Date;

    @Column({ type: 'text', nullable: true })
    bio?: string;

    @Column({ type: 'text', nullable: true })
    profilePictureUrl?: string;

    @OneToOne(() => Users, user => user.profile,{onDelete: 'CASCADE'})
     @JoinColumn()
    user?: Users;

     @OneToMany(() => Tweet, tweet => tweet.user)
    tweets?: Tweet[];

}