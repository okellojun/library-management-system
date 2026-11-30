import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowStatusDto } from './dto/update-borrow-request-status.dto';
export declare class BorrowRequestsService {
    private readonly prisma;
    private readonly config;
    constructor(prisma: PrismaService, config: ConfigService);
    create(userId: string, dto: CreateBorrowRequestDto): Promise<({
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
        };
    } & {
        id: string;
        userId: string;
        bookId: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestedAt: Date;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findAll(): Promise<({
        user: {
            name: string | null;
            id: string;
            email: string;
        };
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
        };
    } & {
        id: string;
        userId: string;
        bookId: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestedAt: Date;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findMine(userId: string): Promise<({
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
        };
    } & {
        id: string;
        userId: string;
        bookId: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestedAt: Date;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    updateStatus(requestId: string, dto: UpdateBorrowStatusDto): Promise<{
        user: {
            name: string | null;
            id: string;
            email: string;
        };
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
        };
    } & {
        id: string;
        userId: string;
        bookId: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        requestedAt: Date;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
