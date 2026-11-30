import { BorrowStatus } from '@prisma/client';
export declare class UpdateBorrowStatusDto {
    status: BorrowStatus;
    dueDate?: string;
}
