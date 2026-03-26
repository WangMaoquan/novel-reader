import { IsString, IsNumber, IsOptional, IsNotEmpty, Min } from 'class-validator';

export class CreateBookmarkDto {
  @IsString()
  bookId: string;

  @IsNumber()
  @Min(0)
  position: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  note?: string;

  @IsNumber()
  @IsOptional()
  chapter?: number;
}
