import { IsString, IsOptional } from 'class-validator';

export class CreatePostDto {
  @IsString()
  postType: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  mediaUrl?: string;
}
