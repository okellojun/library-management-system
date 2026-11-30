import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
    constructor(private prisma: PrismaService) { }

    async create(createBookDto: CreateBookDto) {
        return this.prisma.book.create({ data: createBookDto });
    }

    async findAll(query: { genreId?: string; search?: string; page?: string; limit?: string }) {
        const page = parseInt(query.page ?? '1', 10) || 1;
        const limit = parseInt(query.limit ?? '10', 10) || 10;
        const skip = (page - 1) * limit;

        const where: any = {};

        if (query.genreId) {
            where.genreId = query.genreId;
        }

        if (query.search) {
            where.OR = [
                { title: { contains: query.search, mode: 'insensitive' } },
                { author: { contains: query.search, mode: 'insensitive' } },
            ];
        }

        const [data, total] = await Promise.all([
            this.prisma.book.findMany({
                where,
                skip,
                take: limit,
                include: { genre: true },
            }),
            this.prisma.book.count({ where }),
        ]);

        return {
            data,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const book = await this.prisma.book.findUnique({
            where: { id },
            include: { genre: true },
        });
        if (!book) throw new NotFoundException(`Book with ID ${id} not found`);
        return book;
    }

    async update(id: string, updateBookDto: UpdateBookDto) {
        await this.findOne(id);
        return this.prisma.book.update({
            where: { id },
            data: updateBookDto,
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.book.delete({ where: { id } });
    }
}