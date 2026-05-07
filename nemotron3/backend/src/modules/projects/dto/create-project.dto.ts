import { IsString, IsUrl, IsArray } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsUrl()
  imageUrl: string;

  @IsArray()
  @IsString({ each: true })
  technologies: string[];

  @IsUrl()
  githubUrl: string;

  @IsUrl()
  liveUrl: string;
}