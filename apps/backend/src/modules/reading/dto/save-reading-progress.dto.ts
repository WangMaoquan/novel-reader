import { IsString, IsNumber, IsObject, IsOptional, Min, Max } from 'class-validator';

export class SaveReadingProgressDto {
  @IsString()
  bookId: string;

  @IsNumber()
  @Min(0)
  currentPage: number;

  @IsNumber()
  @Min(0)
  totalPages: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  percentage: number;

  @IsObject()
  @IsOptional()
  metadata?: {
    chapter?: string;
    position?: number;
    lastReadAt?: Date;
  };
}
