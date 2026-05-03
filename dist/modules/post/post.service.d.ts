import { PrismaService } from '../../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreatePostDto): Promise<{
        user: {
            username: string;
            id: string;
            userImage: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        postType: string;
        content: string | null;
        mediaUrl: string | null;
        likeCount: number;
        commentCount: number;
        userId: string;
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
        postType: string;
        content: string | null;
        mediaUrl: string | null;
        likeCount: number;
        commentCount: number;
        userId: string;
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
        postType: string;
        content: string | null;
        mediaUrl: string | null;
        likeCount: number;
        commentCount: number;
        userId: string;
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
        postType: string;
        content: string | null;
        mediaUrl: string | null;
        likeCount: number;
        commentCount: number;
        userId: string;
    }>;
    update(id: string, userId: string, dto: UpdatePostDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        postType: string;
        content: string | null;
        mediaUrl: string | null;
        likeCount: number;
        commentCount: number;
        userId: string;
    }>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
}
