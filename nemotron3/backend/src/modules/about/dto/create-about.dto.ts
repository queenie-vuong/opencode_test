import { IsString } from 'class-validator';

export class CreateAboutDto {
  @IsString()
  title: string;

  @IsString()
  content: string;
}