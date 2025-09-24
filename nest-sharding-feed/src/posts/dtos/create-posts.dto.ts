import { IsInt, IsNotEmpty, IsOptional, Min, MinLength } from 'class-validator';

export class CreatePostDto {
  @IsInt()
  @Min(1)
  userId: number;

  @IsNotEmpty()
  @MinLength(1)
  title: string;

  @IsOptional()
  content?: string;
  
  @IsNotEmpty()
  @MinLength(2)
  country: string;
}