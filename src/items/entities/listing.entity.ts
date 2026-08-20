import { Entity, Column } from 'typeorm';
import { AbstractEntity } from './abstract.entity';

@Entity()
export class Listing extends AbstractEntity<Listing> {
  @Column({ nullable: false })
  description!: string;

  @Column({ default: 0 })
  rating!: number;
}
