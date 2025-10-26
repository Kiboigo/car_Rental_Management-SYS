import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { databaseConfig } from './database/database.config';
import { CarModule } from './car/car.module';
import { CustomerModule } from './customer/customer.module';
import { InsuranceModule } from './insurance/insurance.module';
import { LocationModule } from './location/location.module';
import { MaintananceModule } from './maintanance/maintanance.module';

import { PaymentModule } from './payment/payment.module';
import { RentalModule } from './rental/rental.module';
import { ReservationModule } from './reservation/reservation.module';

@Module({
  imports: [
    // Load global configuration and environment variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [databaseConfig],
    }),
    
    // Database connection module
    DatabaseModule,

    // Feature modules
    CarModule,
    CustomerModule,
    InsuranceModule,
    LocationModule,
    MaintananceModule,
    PaymentModule,
    RentalModule,
    ReservationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
