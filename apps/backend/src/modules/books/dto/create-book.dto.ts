import { IsString, IsOptional, IsNumber, IsArray, MaxLength } from 'class-validator';

export class CreateBookDto {
  @IsNumber()
  seriesId!: number;

  @IsNumber()
  volumeNumber!: number;

  @IsString()
  @MaxLength(500)
  title!: string;

  @IsString()
  authors!: string;

  @IsString()
  @IsOptional()
  @MaxLength(10)
  language?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  publisher?: string;

  @IsArray()
  @IsOptional()
  subjects?: string[];

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  sourceUrl?: string;
}
