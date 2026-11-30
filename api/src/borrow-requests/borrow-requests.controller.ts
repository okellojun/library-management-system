import {
    Body,
    Controller,
    Get,
    Param,
    Patch,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowStatusDto } from './dto/update-borrow-request-status.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

interface AuthenticatedRequest extends Request {
    user: {
        userId?: string;
        id?: string;
        sub?: string;
    };
}

function getUserId(req: AuthenticatedRequest): string {
    const userId =
        req.user?.userId ?? req.user?.id ?? req.user?.sub;

    if (!userId) {
        throw new Error(
            'Authenticated JWT payload must contain userId, id, or sub',
        );
    }

    return userId;
}

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
    constructor(
        private readonly borrowRequestsService: BorrowRequestsService,
    ) { }

    // POST /borrow-requests
    // Patron submits book IDs from their reading list.
    @Post()
    create(
        @Req() req: AuthenticatedRequest,
        @Body() dto: CreateBorrowRequestDto,
    ) {
        return this.borrowRequestsService.create(getUserId(req), dto);
    }

    // GET /borrow-requests/mine
    // Patron sees their own requests.
    @Get('mine')
    findMine(@Req() req: AuthenticatedRequest) {
        return this.borrowRequestsService.findMine(getUserId(req));
    }

    // GET /borrow-requests
    // Librarian sees all requests.
    @Get()
    @UseGuards(RolesGuard)
    @Roles('LIBRARIAN')
    findAll() {
        return this.borrowRequestsService.findAll();
    }

    // PATCH /borrow-requests/:id/status
    // Librarian updates status and, when returning, calculates the fine.
    @Patch(':id/status')
    @UseGuards(RolesGuard)
    @Roles('LIBRARIAN')
    updateStatus(
        @Param('id') id: string,
        @Body() dto: UpdateBorrowStatusDto,
    ) {
        return this.borrowRequestsService.updateStatus(id, dto);
    }
}