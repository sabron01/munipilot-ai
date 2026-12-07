import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateSessionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  username!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(1024)
  password!: string;
}
