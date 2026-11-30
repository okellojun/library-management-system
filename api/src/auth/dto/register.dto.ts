import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional, IsIn } from "class-validator";
import { Role } from "@prisma/client";

export class RegisterDto {
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;

    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsOptional()
    @IsIn([Role.PATRON, Role.LIBRARIAN])
    role?: 'PATRON' | 'LIBRARIAN';
}