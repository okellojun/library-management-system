import {
    IsDateString,
    IsString,
    IsUUID,
    Matches,
} from 'class-validator';

export class CreateBookingDto {
    @IsUUID('4')
    spaceId: string;

    // Calendar date, e.g. 2026-12-01
    @IsDateString()
    date: string;

    // 24-hour time, e.g. 09:00
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'startTime must use HH:mm format',
    })
    startTime: string;

    // 24-hour time, e.g. 10:30
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: 'endTime must use HH:mm format',
    })
    endTime: string;
}