import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Policy } from '../policies/policy.entity';
import { User } from '../users/user.entity';

@Entity('policy_events')
@Index(['policyId'])
@Index(['userId'])
export class PolicyEvent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'policy_id' })
  policyId!: number;

  @Column({ name: 'user_id' })
  userId!: number;

  @Column({ length: 100 })
  eventType!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @ManyToOne(() => Policy)
  @JoinColumn({ name: 'policy_id' })
  policy!: Policy;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user!: User;
}
