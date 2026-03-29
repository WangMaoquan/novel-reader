import { IsString, MinLength, MaxLength } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  username?: string;

  @IsString()
  @MinLength(6)
  @MaxLength(200)
  password?: string;

  @IsString()
  @MaxLength(200)
  avatar?: string;
}
