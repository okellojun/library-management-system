"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowRequestsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const fine_calculator_1 = require("./fine-calculator");
let BorrowRequestsService = class BorrowRequestsService {
    constructor(prisma, config) {
        this.prisma = prisma;
        this.config = config;
    }
    async create(userId, dto) {
        const bookIds = [...new Set(dto.bookIds)];
        if (bookIds.length === 0) {
            throw new common_1.BadRequestException('Select at least one book');
        }
        const books = await this.prisma.book.findMany({
            where: {
                id: { in: bookIds },
            },
            select: { id: true },
        });
        if (books.length !== bookIds.length) {
            throw new common_1.NotFoundException('One or more selected books do not exist');
        }
        return this.prisma.$transaction(bookIds.map((bookId) => this.prisma.borrowRequest.create({
            data: {
                userId,
                bookId,
            },
            include: {
                book: true,
            },
        })));
    }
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
    async findMine(userId) {
        return this.prisma.borrowRequest.findMany({
            where: { userId },
            include: { book: true },
            orderBy: { requestedAt: 'desc' },
        });
    }
    async updateStatus(requestId, dto) {
        const request = await this.prisma.borrowRequest.findUnique({
            where: { id: requestId },
        });
        if (!request) {
            throw new common_1.NotFoundException('Borrow request not found');
        }
        const data = {
            status: dto.status,
        };
        if (dto.dueDate) {
            const dueDate = new Date(dto.dueDate);
            if (Number.isNaN(dueDate.getTime())) {
                throw new common_1.BadRequestException('Invalid due date');
            }
            data.dueDate = dueDate;
        }
        if (dto.status === client_1.BorrowStatus.RETURNED) {
            const dueDate = dto.dueDate
                ? new Date(dto.dueDate)
                : request.dueDate;
            if (!dueDate) {
                throw new common_1.BadRequestException('A due date must be set before marking a book as returned');
            }
            const returnDate = new Date();
            const ratePerDay = Number(this.config.get('FINE_RATE_PER_DAY') ?? 50);
            if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
                throw new common_1.BadRequestException('FINE_RATE_PER_DAY must be a non-negative number');
            }
            data.returnedAt = returnDate;
            data.dueDate = dueDate;
            data.fineAmount = (0, fine_calculator_1.calculateFine)(dueDate, returnDate, ratePerDay);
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
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map