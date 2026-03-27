import { IsString, IsNumber, Min } from 'class-validator';

export class SaveReadingProgressDto {
  @IsString()
  bookId: string;

  @IsNumber()
  @Min(0)
  chapterIndex: number;

  @IsNumber()
  @Min(0)
  position: number;

  @IsNumber()
  @Min(0)
  percentage: number;
}
