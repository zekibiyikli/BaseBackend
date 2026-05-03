import { IsString, IsOptional } from 'class-validator';

export class UpdateStoryDto {
  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @IsOptional()
  @IsString()
  storyType?: string;
}
