import { IsString, IsUrl, IsArray } from 'class-validator';

export class CreateBlogDto {
  @IsString()
  title: string;

  @IsString()
  excerpt: string;

  @IsUrl()
  imageUrl: string;

  @IsString()
  author: string;

  @IsString()
  date: string;

  @IsString()
  readTime: string;

  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @IsString()
  slug: string;
}