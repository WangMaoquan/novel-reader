import { IsNumber } from 'class-validator';

export class AddBookDto {
  @IsNumber()
  bookId!: number;
}
