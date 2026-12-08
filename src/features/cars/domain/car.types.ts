export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  plateNumber: string;
  createdAt: Date;
}

export interface CreateCarData {
  brand: string;
  model: string;
  year: number;
  price: number;
  plateNumber: string;
}

export interface CarsRepository {
  findAll(): Promise<Car[]>;
  findById(id: number): Promise<Car | null>;
  findByPlateNumber(plateNumber: string): Promise<Car | null>;
  create(data: CreateCarData): Promise<Car>;
  deleteById(id: number): Promise<Car>;
}

export const CARS_REPOSITORY = Symbol('CARS_REPOSITORY');
