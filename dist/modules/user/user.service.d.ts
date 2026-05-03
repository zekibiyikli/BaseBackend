import { PrismaService } from '../../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        username: string;
        nameSurname: string;
        sex: string | null;
        id: string;
        userImage: string | null;
        headerImage: string | null;
        bio: string | null;
        userScore: number;
        birthdate: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        username: string;
        nameSurname: string;
        sex: string | null;
        id: string;
        userImage: string | null;
        headerImage: string | null;
        bio: string | null;
        userScore: number;
        birthdate: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateUserDto): Promise<{
        username: string;
        nameSurname: string;
        email: string;
        password: string | null;
        sex: string | null;
        id: string;
        userImage: string | null;
        headerImage: string | null;
        bio: string | null;
        userScore: number;
        loginType: string;
        accessToken: string | null;
        refreshToken: string | null;
        birthdate: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
