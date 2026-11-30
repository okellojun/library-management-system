import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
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
