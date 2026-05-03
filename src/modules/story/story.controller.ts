import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { StoryService } from './story.service';
import { CreateStoryDto } from './dto/create-story.dto';
import { UpdateStoryDto } from './dto/update-story.dto';
import { GetUser } from '../auth/decorators/get-user.decorator';

@ApiTags('Stories')
@ApiBearerAuth()
@Controller('stories')
export class StoryController {
  constructor(private readonly storyService: StoryService) {}

  @Post()
  create(@GetUser('id') userId: string, @Body() dto: CreateStoryDto) {
    return this.storyService.create(userId, dto);
  }

  @Get()
  findAll() {
    return this.storyService.findAll();
  }

  @Get('my')
  findMine(@GetUser('id') userId: string) {
    return this.storyService.findByUser(userId);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.storyService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.storyService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @GetUser('id') userId: string,
    @Body() dto: UpdateStoryDto,
  ) {
    return this.storyService.update(id, userId, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @GetUser('id') userId: string) {
    return this.storyService.remove(id, userId);
  }
}
