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
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            publishedYear: number | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        userId: string;
        bookId: string;
        requestedAt: Date;
        returnedAt: Date | null;
        fineAmount: number;
    })[]>;
    findAll(): Promise<({
        user: {
            email: string;
            name: string | null;
            id: string;
        };
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            publishedYear: number | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        userId: string;
        bookId: string;
        requestedAt: Date;
        returnedAt: Date | null;
        fineAmount: number;
    })[]>;
    findMine(userId: string): Promise<({
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            publishedYear: number | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        userId: string;
        bookId: string;
        requestedAt: Date;
        returnedAt: Date | null;
        fineAmount: number;
    })[]>;
    updateStatus(requestId: string, dto: UpdateBorrowStatusDto): Promise<{
        user: {
            email: string;
            name: string | null;
            id: string;
        };
        book: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            publishedYear: number | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        userId: string;
        bookId: string;
        requestedAt: Date;
        returnedAt: Date | null;
        fineAmount: number;
    }>;
}
