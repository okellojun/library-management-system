import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
    const dueDate = new Date('2026-06-10T12:00:00.000Z');
    const ratePerDay = 50;

    it('returns zero when a book is returned on time', () => {
        const returnDate = new Date('2026-06-10T12:00:00.000Z');

        expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(0);
    });

    it('returns zero when a book is returned early', () => {
        const returnDate = new Date('2026-06-09T12:00:00.000Z');

        expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(0);
    });

    it('calculates a one-day fine for a return one hour late', () => {
        const returnDate = new Date('2026-06-10T13:00:00.000Z');

        expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(50);
    });

    it('calculates the fine for multiple overdue days', () => {
        const returnDate = new Date('2026-06-13T12:00:00.000Z');

        expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(150);
    });

    it('rounds a partial overdue day up to one day', () => {
        const returnDate = new Date('2026-06-11T11:00:00.000Z');

        expect(calculateFine(dueDate, returnDate, ratePerDay)).toBe(50);
    });

    it('rejects a negative fine rate', () => {
        const returnDate = new Date('2026-06-11T12:00:00.000Z');

        expect(() =>
            calculateFine(dueDate, returnDate, -10),
        ).toThrow('Fine rate must be a non-negative number');
    });
});