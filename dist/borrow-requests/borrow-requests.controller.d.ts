import { Request } from 'express';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowStatusDto } from './dto/update-borrow-request-status.dto';
interface AuthenticatedRequest extends Request {
    user: {
        userId?: string;
        id?: string;
        sub?: string;
    };
}
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(req: AuthenticatedRequest, dto: CreateBorrowRequestDto): Promise<({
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
    findMine(req: AuthenticatedRequest): Promise<({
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
    updateStatus(id: string, dto: UpdateBorrowStatusDto): Promise<{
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
export {};
