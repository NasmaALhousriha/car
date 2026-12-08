import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { CarsModule } from './features/cars/cars.module.js';
import { PrismaModule } from './core/database/prisma.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [PrismaModule, CarsModule],
})
export class AppModule {}
