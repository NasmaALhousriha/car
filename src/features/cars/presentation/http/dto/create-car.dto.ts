import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateCarDto {
  @IsString({ message: 'اسم الشركة المصنعة يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'اسم الشركة المصنعة مطلوب' })
  brand: string;

  @IsString({ message: 'موديل السيارة يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'موديل السيارة مطلوب' })
  model: string;

  @Type(() => Number)
  @IsInt({ message: 'سنة الصنع يجب أن تكون رقماً صحيحاً' })
  @Min(1950, { message: 'سنة الصنع غير صالحة' })
  year: number;

  @Type(() => Number)
  @IsInt({ message: 'السعر يجب أن يكون رقماً صحيحاً' })
  @Min(1, { message: 'السعر يجب أن يكون أكبر من صفر' })
  price: number;

  @IsString({ message: 'رقم اللوحة يجب أن يكون نصاً' })
  @IsNotEmpty({ message: 'رقم اللوحة مطلوب' })
  plateNumber: string;
}
