import {
    Controller,
    Get,
    Post,
    Body,
    Req,
    UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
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

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    // POST /bookings
    // Any authenticated patron can book an available space.
    @Post()
    create(
        @Req() req: AuthenticatedRequest,
        @Body() dto: CreateBookingDto,
    ) {
        return this.bookingsService.create(getUserId(req), dto);
    }

    // GET /bookings/mine
    @Get('mine')
    findMine(@Req() req: AuthenticatedRequest) {
        return this.bookingsService.findMine(getUserId(req));
    }

    // GET /bookings
    // Only librarians can view all bookings.
    @Get()
    @UseGuards(RolesGuard)
    @Roles('LIBRARIAN')
    findAll() {
        return this.bookingsService.findAll();
    }
}