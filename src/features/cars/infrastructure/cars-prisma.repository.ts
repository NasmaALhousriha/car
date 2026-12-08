import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../core/database/prisma.service.js';
import type {
  Car,
  CarsRepository,
  CreateCarData,
} from '../domain/car.types.js';

@Injectable()
export class CarsPrismaRepository implements CarsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Car[]> {
    return this.prisma.car.findMany({
      orderBy: { id: 'desc' },
    });
  }

  findById(id: number): Promise<Car | null> {
    return this.prisma.car.findUnique({
      where: { id },
    });
  }

  findByPlateNumber(plateNumber: string): Promise<Car | null> {
    return this.prisma.car.findUnique({
      where: { plateNumber },
    });
  }

  create(data: CreateCarData): Promise<Car> {
    return this.prisma.car.create({ data });
  }

  deleteById(id: number): Promise<Car> {
    return this.prisma.car.delete({
      where: { id },
    });
  }
}
