import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createBookDto: CreateBookDto): Promise<{
        id: string;
        title: string;
        author: string;
        publishedYear: number | null;
        isbn: string | null;
        totalCopies: number;
        createdAt: Date;
        updatedAt: Date;
        genreId: string;
    }>;
    findAll(query: {
        genreId?: string;
        search?: string;
        page?: string;
        limit?: string;
    }): Promise<{
        data: ({
            genre: {
                id: string;
                name: string;
            };
        } & {
            id: string;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            createdAt: Date;
            updatedAt: Date;
            genreId: string;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<{
        genre: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        title: string;
        author: string;
        publishedYear: number | null;
        isbn: string | null;
        totalCopies: number;
        createdAt: Date;
        updatedAt: Date;
        genreId: string;
    }>;
    update(id: string, updateBookDto: UpdateBookDto): Promise<{
        id: string;
        title: string;
        author: string;
        publishedYear: number | null;
        isbn: string | null;
        totalCopies: number;
        createdAt: Date;
        updatedAt: Date;
        genreId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        title: string;
        author: string;
        publishedYear: number | null;
        isbn: string | null;
        totalCopies: number;
        createdAt: Date;
        updatedAt: Date;
        genreId: string;
    }>;
}
