import { IsDateString, IsEnum, IsOptional } from "class-validator";
import { BorrowStatus } from '@prisma/client'

export class UpdateBorrowStatusDto {
    @IsEnum(BorrowStatus)
    status: BorrowStatus;

    // A librarian can set or revise the due date.
    @IsOptional()
    @IsDateString()
    dueDate?: string;
}