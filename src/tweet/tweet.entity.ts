import { Users } from "src/users/user.entity";
import { Hashtag } from 'src/hashtag/hashtag.entity';
import { Column, CreateDateColumn, UpdateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, ManyToMany, JoinTable } from "typeorm";

@Entity()
export class Tweet {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text', nullable: true })
  text?: string;

  @Column({ type: 'text', nullable: true })
  image?: string;

  @Column({ type: 'timestamp', nullable: true })
  date?: Date;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updateAt?: Date;

  @ManyToOne(() => Users, user => user.tweets, { nullable: false, onDelete: 'CASCADE' ,eager:true})
  @JoinColumn({ name: 'userId' })
  user!: Users;

  @ManyToMany(() => Hashtag, (hashtag: Hashtag) => hashtag.tweets, { cascade: true, eager: true })
  @JoinTable({ name: 'tweet_hashtags' })
  hashtags?: Hashtag[];
}
