import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGenreDto: CreateGenreDto): Promise<{
        name: string;
        id: string;
    }>;
    findAll(): Promise<({
        books: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            publishedYear: number | null;
        }[];
    } & {
        name: string;
        id: string;
    })[]>;
    findOne(id: string): Promise<{
        books: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            author: string;
            isbn: string | null;
            totalCopies: number;
            genreId: string;
            publishedYear: number | null;
        }[];
    } & {
        name: string;
        id: string;
    }>;
    update(id: string, updateGenreDto: UpdateGenreDto): Promise<{
        name: string;
        id: string;
    }>;
    remove(id: string): Promise<{
        name: string;
        id: string;
    }>;
}
