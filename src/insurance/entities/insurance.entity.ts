import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Rental } from '../../rental/entities/rental.entity';

export enum InsuranceType {
  BASIC = 'basic',
  PREMIUM = 'premium',
  THIRD_PARTY = 'third_party',
}

@Entity({ name: 'insurances' })
export class Insurance {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Rental, (rental) => rental.insurances, { onDelete: 'CASCADE' })
  rental: Rental;

  @Column({ type: 'enum', enum: InsuranceType, default: InsuranceType.BASIC })
  type: InsuranceType;

  @Column('decimal', { precision: 10, scale: 2 })
  premiumAmount: number;

  @Column({ nullable: true })
  provider?: string;

  @CreateDateColumn()
  addedAt: Date;
}
