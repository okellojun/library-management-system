import {
    BadRequestException,
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
    constructor(private readonly prisma: PrismaService) { }

    async create(userId: string, dto: CreateBookingDto) {
        if (dto.startTime >= dto.endTime) {
            throw new BadRequestException(
                'The booking end time must be after its start time',
            );
        }

        const parsedDate = new Date(`${dto.date}T00:00:00.000Z`);

        if (Number.isNaN(parsedDate.getTime())) {
            throw new BadRequestException('Invalid booking date');
        }

        const space = await this.prisma.space.findUnique({
            where: { id: dto.spaceId },
        });

        if (!space) {
            throw new NotFoundException('Space not found');
        }

        // findFirst checks whether an active booking overlaps this time.
        const conflictingBooking =
            await this.prisma.booking.findFirst({
                where: {
                    spaceId: dto.spaceId,
                    date: parsedDate,
                    status: {
                        not: BookingStatus.CANCELLED,
                    },
                    startTime: {
                        lt: dto.endTime,
                    },
                    endTime: {
                        gt: dto.startTime,
                    },
                },
            });

        if (conflictingBooking) {
            throw new ConflictException(
                'This space is already booked during the requested time',
            );
        }

        return this.prisma.booking.create({
            data: {
                userId,
                spaceId: dto.spaceId,
                date: parsedDate,
                startTime: dto.startTime,
                endTime: dto.endTime,
            },
            include: {
                space: true,
            },
        });
    }

    // Librarian view of all bookings.
    async findAll() {
        return this.prisma.booking.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                space: true,
            },
            orderBy: [
                { date: 'asc' },
                { startTime: 'asc' },
            ],
        });
    }

    // Patron view of their own bookings.
    async findMine(userId: string) {
        return this.prisma.booking.findMany({
            where: { userId },
            include: { space: true },
            orderBy: [
                { date: 'asc' },
                { startTime: 'asc' },
            ],
        });
    }
}