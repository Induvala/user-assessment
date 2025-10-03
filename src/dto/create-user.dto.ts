import { IsString, MaxLength, IsArray, ArrayNotEmpty, ArrayUnique } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  roles: string[];

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  groups: string[];
}
