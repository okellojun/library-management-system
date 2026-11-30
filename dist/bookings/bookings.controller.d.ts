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
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            location: string | null;
            capacity: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: string;
        spaceId: string;
        date: Date;
        startTime: string;
        endTime: string;
    }>;
    findMine(req: AuthenticatedRequest): Promise<({
        space: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            location: string | null;
            capacity: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: string;
        spaceId: string;
        date: Date;
        startTime: string;
        endTime: string;
    })[]>;
    findAll(): Promise<({
        user: {
            email: string;
            name: string | null;
            id: string;
        };
        space: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            location: string | null;
            capacity: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.BookingStatus;
        userId: string;
        spaceId: string;
        date: Date;
        startTime: string;
        endTime: string;
    })[]>;
}
export {};
