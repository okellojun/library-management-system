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
    findMine(req: AuthenticatedRequest): Promise<({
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
    updateStatus(id: string, dto: UpdateBorrowStatusDto): Promise<{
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
export {};
