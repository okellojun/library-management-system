import { Request } from 'express';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
interface AuthenticatedRequest extends Request {
    user: {
        userId?: string;
        id?: string;
        sub?: string;
    };
}
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(req: AuthenticatedRequest, dto: CreateBookingDto): Promise<{
        space: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            location: string | null;
            capacity: number;
        };
    } & {
        id: string;
        date: Date;
        startTime: string;
        endTime: string;
        status: import(".prisma/client").$Enums.BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        spaceId: string;
    }>;
    findMine(req: AuthenticatedRequest): Promise<({
        space: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            location: string | null;
            capacity: number;
        };
    } & {
        id: string;
        date: Date;
        startTime: string;
        endTime: string;
        status: import(".prisma/client").$Enums.BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        spaceId: string;
    })[]>;
    findAll(): Promise<({
        user: {
            id: string;
            name: string | null;
            email: string;
        };
        space: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            location: string | null;
            capacity: number;
        };
    } & {
        id: string;
        date: Date;
        startTime: string;
        endTime: string;
        status: import(".prisma/client").$Enums.BookingStatus;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        spaceId: string;
    })[]>;
}
export {};
