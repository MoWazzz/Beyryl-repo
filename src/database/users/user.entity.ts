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
import { Organization } from '../organizations/organization.entity';

@Entity('users')
@Index(['organizationId'])
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'organization_id' })
  organizationId!: number;

  @Column({ length: 255 })
  name!: string;

  @Index({ unique: true })
  @Column({ length: 255 })
  email!: string;

  @Column({ name: 'password_hash', length: 255, nullable: true })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 20, default: 'user' })
  role!: 'user' | 'admin';

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @ManyToOne(() => Organization, (organization) => organization.users)
  @JoinColumn({ name: 'organization_id' })
  organization!: Organization;
}
