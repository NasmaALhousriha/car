import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { AppException } from '../../../shared/exceptions/app.exception.js';
import { successResponse } from '../../../shared/utils/response.util.js';
import { CARS_REPOSITORY, type CarsRepository } from '../domain/car.types.js';
import type { CreateCarDto } from '../presentation/http/dto/create-car.dto.js';

@Injectable()
export class CarsApplicationService {
  constructor(
    @Inject(CARS_REPOSITORY)
    private readonly carsRepository: CarsRepository,
  ) {}

  async getCars() {
    const response = await this.carsRepository.findAll();
    return successResponse({ response });
  }

  async createCar(dto: CreateCarDto) {
    const plateNumber = dto.plateNumber.trim();
    const exists = await this.carsRepository.findByPlateNumber(plateNumber);

    if (exists) {
      throw new AppException({
        message: 'رقم اللوحة مسجل مسبقاً',
        errorCode: 'CAR_PLATE_ALREADY_EXISTS',
        statusCode: HttpStatus.CONFLICT,
      });
    }

    const response = await this.carsRepository.create({
      brand: dto.brand.trim(),
      model: dto.model.trim(),
      year: dto.year,
      price: dto.price,
      plateNumber,
    });

    return successResponse({ response });
  }

  async deleteCar(id: number) {
    const car = await this.carsRepository.findById(id);

    if (!car) {
      throw new AppException({
        message: 'السيارة غير موجودة',
        errorCode: 'CAR_NOT_FOUND',
        statusCode: HttpStatus.NOT_FOUND,
      });
    }

    const response = await this.carsRepository.deleteById(id);
    return successResponse({ response });
  }
}
