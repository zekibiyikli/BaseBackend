"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const STORY_DURATION_MS = 24 * 60 * 60 * 1000;
let StoryService = class StoryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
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
    async findByUser(userId) {
        return this.prisma.story.findMany({
            where: { userId, expiresAt: { gt: new Date() } },
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { id: true, username: true, userImage: true } } },
        });
    }
    async findOne(id) {
        const story = await this.prisma.story.findUnique({
            where: { id },
            include: { user: { select: { id: true, username: true, userImage: true } } },
        });
        if (!story)
            throw new common_1.NotFoundException('Story not found');
        return story;
    }
    async update(id, userId, dto) {
        const story = await this.findOne(id);
        if (story.userId !== userId)
            throw new common_1.ForbiddenException('Access denied');
        return this.prisma.story.update({ where: { id }, data: dto });
    }
    async remove(id, userId) {
        const story = await this.findOne(id);
        if (story.userId !== userId)
            throw new common_1.ForbiddenException('Access denied');
        await this.prisma.story.delete({ where: { id } });
        return { message: 'Story deleted successfully' };
    }
};
exports.StoryService = StoryService;
exports.StoryService = StoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StoryService);
//# sourceMappingURL=story.service.js.map