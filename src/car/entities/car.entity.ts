import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum CarStatus {
  AVAILABLE = 'available',
  RENTED = 'rented',
  MAINTENANCE = 'maintenance',
}

export enum TransmissionType {
  AUTOMATIC = 'automatic',
  MANUAL = 'manual',
}

@Entity({ name: 'cars' })
export class Car {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  brand: string;

  @Column({ length: 50 })
  model: string;

  @Column()
  year: number;

  @Column({ unique: true })
  licensePlate: string;

  @Column('decimal', { precision: 10, scale: 2 })
  dailyRate: number;

  @Column({
    type: 'enum',
    enum: CarStatus,
    default: CarStatus.AVAILABLE,
  })
  status: CarStatus;

  @Column({
    type: 'enum',
    enum: TransmissionType,
  })
  transmission: TransmissionType;

  @Column({ nullable: true, length: 20 })
  color: string;

  @Column({ nullable: true })
  mileage: number;

  @Column({ nullable: true })
  imageUrl: string;
}
