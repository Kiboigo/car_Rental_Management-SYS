import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Car } from '../../car/entities/car.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { Payment } from '../../payment/entities/payment.entity';
import { Insurance } from '../../insurance/entities/insurance.entity';
import { Reservation } from '../../reservation/entities/reservation.entity';

export enum RentalStatus {
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity({ name: 'rentals' })
export class Rental {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ type: 'enum', enum: RentalStatus, default: RentalStatus.ONGOING })
  status: RentalStatus;

  @OneToMany(() => Payment, (payment) => payment.rental, { cascade: true })
  payments: Payment[];

  @OneToMany(() => Insurance, (ins) => ins.rental, { cascade: true, eager: true })
  insurances: Insurance[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
