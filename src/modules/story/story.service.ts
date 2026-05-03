import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStoryDto } from './dto/create-story.dto';
import { UpdateStoryDto } from './dto/update-story.dto';

const STORY_DURATION_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class StoryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateStoryDto) {
    const expiresAt = dto.expiresAt
      ? new Date(dto.expiresAt)
      : new Date(Date.now() + STORY_DURATION_MS);

    return this.prisma.story.create({
      data: { userId, mediaUrl: dto.mediaUrl, storyType: dto.storyType, expiresAt },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });
  }

  async findAll() {
    return this.prisma.story.findMany({
      where: { expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.story.findMany({
      where: { userId, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });
  }

  async findOne(id: string) {
    const story = await this.prisma.story.findUnique({
      where: { id },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });

    if (!story) throw new NotFoundException('Story not found');
    return story;
  }

  async update(id: string, userId: string, dto: UpdateStoryDto) {
    const story = await this.findOne(id);
    if (story.userId !== userId) throw new ForbiddenException('Access denied');

    return this.prisma.story.update({ where: { id }, data: dto });
  }

  async remove(id: string, userId: string) {
    const story = await this.findOne(id);
    if (story.userId !== userId) throw new ForbiddenException('Access denied');

    await this.prisma.story.delete({ where: { id } });
    return { message: 'Story deleted successfully' };
  }
}
