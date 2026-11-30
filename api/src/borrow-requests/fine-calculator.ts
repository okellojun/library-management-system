const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export function calculateFine(
    dueDate: Date,
    returnDate: Date,
    ratePerDay: number,
): number {
    if (
        !(dueDate instanceof Date) ||
        !(returnDate instanceof Date) ||
        Number.isNaN(dueDate.getTime()) ||
        Number.isNaN(returnDate.getTime())
    ) {
        throw new Error('Due date and return date must be valid dates');
    }

    if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
        throw new Error('Fine rate must be a non-negative number');
    }

    const overdueMilliseconds = returnDate.getTime() - dueDate.getTime();

    if (overdueMilliseconds <= 0) {
        return 0;
    }

    const overdueDays = Math.ceil(
        overdueMilliseconds / MILLISECONDS_PER_DAY,
    );

    return overdueDays * ratePerDay;
}