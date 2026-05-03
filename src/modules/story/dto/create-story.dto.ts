import { IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateStoryDto {
  @IsString()
  mediaUrl: string;

  @IsString()
  storyType: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
