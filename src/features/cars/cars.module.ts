import { Module } from '@nestjs/common';
import { CarsApplicationService } from './application/cars.application.service.js';
import { CARS_REPOSITORY } from './domain/car.types.js';
import { CarsPrismaRepository } from './infrastructure/cars-prisma.repository.js';
import { CarsController } from './presentation/http/cars.controller.js';

@Module({
  controllers: [CarsController],
  providers: [
    CarsApplicationService,
    CarsPrismaRepository,
    {
      provide: CARS_REPOSITORY,
      useExisting: CarsPrismaRepository,
    },
  ],
  exports: [CarsApplicationService],
})
export class CarsModule {}
