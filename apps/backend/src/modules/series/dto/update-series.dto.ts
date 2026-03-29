import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateSeriesDto {
  @IsString()
  @IsOptional()
  @MaxLength(500)
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;
}
