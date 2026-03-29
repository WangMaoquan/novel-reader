import { IsNumber, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateHighlightDto {
  @IsNumber()
  chapterId!: number;

  @IsNumber()
  startPosition!: number;

  @IsNumber()
  endPosition!: number;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  highlightColor?: string;

  @IsString()
  @IsOptional()
  note?: string;
}
