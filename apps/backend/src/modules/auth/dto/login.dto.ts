import { IsString, MinLength, MaxLength, IsOptional, IsEmail } from 'class-validator';

export class LoginDto {
  @IsOptional()
  @IsEmail()
  @MaxLength(200)
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  username?: string;

  @IsString()
  @MinLength(6)
  @MaxLength(200)
  password!: string;
}
