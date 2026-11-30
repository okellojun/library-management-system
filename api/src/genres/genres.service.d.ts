import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGenreDto: CreateGenreDto): Promise<{
        id: string;
        name: string;
    }>;
    findAll(): Promise<({
        books: {
            id: string;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        name: string;
    })[]>;
    findOne(id: string): Promise<{
        books: {
            id: string;
            title: string;
            author: string;
            publishedYear: number | null;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
    } & {
        id: string;
        name: string;
    }>;
    update(id: string, updateGenreDto: UpdateGenreDto): Promise<{
        id: string;
        name: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
    }>;
}
