import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BorrowRequestsController } from './borrow-requests.controller';
import { BorrowRequestsService } from './borrow-requests.service';

@Module({
    imports: [ConfigModule],
    controllers: [BorrowRequestsController],
    providers: [BorrowRequestsService],
    exports: [BorrowRequestsService],
})
export class BorrowRequestsModule { }