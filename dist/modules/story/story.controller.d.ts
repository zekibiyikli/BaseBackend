import { StoryService } from './story.service';
import { CreateStoryDto } from './dto/create-story.dto';
import { UpdateStoryDto } from './dto/update-story.dto';
export declare class StoryController {
    private readonly storyService;
    constructor(storyService: StoryService);
    create(userId: string, dto: CreateStoryDto): Promise<{
        user: {
            username: string;
            id: string;
            userImage: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        mediaUrl: string;
        likeCount: number;
        userId: string;
        storyType: string;
        expiresAt: Date;
    }>;
    findAll(): Promise<({
        user: {
            username: string;
            id: string;
            userImage: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        mediaUrl: string;
        likeCount: number;
        userId: string;
        storyType: string;
        expiresAt: Date;
    })[]>;
    findMine(userId: string): Promise<({
        user: {
            username: string;
            id: string;
            userImage: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        mediaUrl: string;
        likeCount: number;
        userId: string;
        storyType: string;
        expiresAt: Date;
    })[]>;
    findByUser(userId: string): Promise<({
        user: {
            username: string;
            id: string;
            userImage: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        mediaUrl: string;
        likeCount: number;
        userId: string;
        storyType: string;
        expiresAt: Date;
    })[]>;
    findOne(id: string): Promise<{
        user: {
            username: string;
            id: string;
            userImage: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        mediaUrl: string;
        likeCount: number;
        userId: string;
        storyType: string;
        expiresAt: Date;
    }>;
    update(id: string, userId: string, dto: UpdateStoryDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        mediaUrl: string;
        likeCount: number;
        userId: string;
        storyType: string;
        expiresAt: Date;
    }>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
}
