import { IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateSeriesDto {
  @IsString()
  @MaxLength(500)
  title!: string;

  @IsString()
  @IsOptional()
  description?: string;
}
