import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CarsApplicationService } from '../../application/cars.application.service.js';
import { CreateCarDto } from './dto/create-car.dto.js';

@Controller('cars')
export class CarsController {
  constructor(
    private readonly carsApplicationService: CarsApplicationService,
  ) {}

  @Get()
  getCars() {
    return this.carsApplicationService.getCars();
  }

  @Post()
  createCar(@Body() dto: CreateCarDto) {
    return this.carsApplicationService.createCar(dto);
  }

  @Delete(':id')
  deleteCar(@Param('id', ParseIntPipe) id: number) {
    return this.carsApplicationService.deleteCar(id);
  }
}
