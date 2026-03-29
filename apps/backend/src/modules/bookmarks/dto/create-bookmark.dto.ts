import { IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateBookmarkDto {
  @IsNumber()
  chapterId!: number;

  @IsNumber()
  position!: number;

  @IsString()
  @IsOptional()
  note?: string;
}
