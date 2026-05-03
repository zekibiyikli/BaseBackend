import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreatePostDto) {
    return this.prisma.post.create({
      data: { userId, ...dto },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });
  }

  async findAll() {
    return this.prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.post.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });
  }

  async findOne(id: string) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: { user: { select: { id: true, username: true, userImage: true } } },
    });

    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async update(id: string, userId: string, dto: UpdatePostDto) {
    const post = await this.findOne(id);
    if (post.userId !== userId) throw new ForbiddenException('Access denied');

    return this.prisma.post.update({ where: { id }, data: dto });
  }

  async remove(id: string, userId: string) {
    const post = await this.findOne(id);
    if (post.userId !== userId) throw new ForbiddenException('Access denied');

    await this.prisma.post.delete({ where: { id } });
    return { message: 'Post deleted successfully' };
  }
}
