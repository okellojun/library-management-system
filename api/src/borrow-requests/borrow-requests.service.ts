import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BorrowStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowStatusDto } from './dto/update-borrow-request-status.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly config: ConfigService,
    ) { }

    async create(
        userId: string,
        dto: CreateBorrowRequestDto,
    ) {
        const bookIds = [...new Set(dto.bookIds)];

        if (bookIds.length === 0) {
            throw new BadRequestException('Select at least one book');
        }

        const books = await this.prisma.book.findMany({
            where: {
                id: { in: bookIds },
            },
            select: { id: true },
        });

        if (books.length !== bookIds.length) {
            throw new NotFoundException(
                'One or more selected books do not exist',
            );
        }

        return this.prisma.$transaction(
            bookIds.map((bookId) =>
                this.prisma.borrowRequest.create({
                    data: {
                        userId,
                        bookId,
                    },
                    include: {
                        book: true,
                    },
                }),
            ),
        );
    }

    // Librarian view: all requests, with patron and book details.
    async findAll() {
        return this.prisma.borrowRequest.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                book: true,
            },
            orderBy: {
                requestedAt: 'desc',
            },
        });
    }

    // Patron view: only the signed-in patron's requests.
    async findMine(userId: string) {
        return this.prisma.borrowRequest.findMany({
            where: { userId },
            include: { book: true },
            orderBy: { requestedAt: 'desc' },
        });
    }

    async updateStatus(
        requestId: string,
        dto: UpdateBorrowStatusDto,
    ) {
        const request = await this.prisma.borrowRequest.findUnique({
            where: { id: requestId },
        });

        if (!request) {
            throw new NotFoundException('Borrow request not found');
        }

        const data: Prisma.BorrowRequestUpdateInput = {
            status: dto.status,
        };

        if (dto.dueDate) {
            const dueDate = new Date(dto.dueDate);

            if (Number.isNaN(dueDate.getTime())) {
                throw new BadRequestException('Invalid due date');
            }

            data.dueDate = dueDate;
        }

        if (dto.status === BorrowStatus.RETURNED) {
            const dueDate = dto.dueDate
                ? new Date(dto.dueDate)
                : request.dueDate;

            if (!dueDate) {
                throw new BadRequestException(
                    'A due date must be set before marking a book as returned',
                );
            }

            const returnDate = new Date();
            const ratePerDay = Number(
                this.config.get<string>('FINE_RATE_PER_DAY') ?? 50,
            );

            if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
                throw new BadRequestException(
                    'FINE_RATE_PER_DAY must be a non-negative number',
                );
            }

            data.returnedAt = returnDate;
            data.dueDate = dueDate;
            data.fineAmount = calculateFine(
                dueDate,
                returnDate,
                ratePerDay,
            );
        }

        return this.prisma.borrowRequest.update({
            where: { id: requestId },
            data,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                book: true,
            },
        });
    }
}