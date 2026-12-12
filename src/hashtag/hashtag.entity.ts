import { Tweet } from 'src/tweet/tweet.entity';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Hashtag {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  name!: string;

  @ManyToMany(() => Tweet, tweet => tweet.hashtags,{onDelete:'CASCADE'})
  tweets?: Tweet[];

  @DeleteDateColumn()
  deleteAt?:Date

  @CreateDateColumn()
  createdAt?: Date;
}
