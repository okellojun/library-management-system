"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fine_calculator_1 = require("./fine-calculator");
describe('calculateFine', function () {
    var dueDate = new Date('2026-06-10T12:00:00.000Z');
    var ratePerDay = 50;
    it('returns zero when a book is returned on time', function () {
        var returnDate = new Date('2026-06-10T12:00:00.000Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, ratePerDay)).toBe(0);
    });
    it('returns zero when a book is returned early', function () {
        var returnDate = new Date('2026-06-09T12:00:00.000Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, ratePerDay)).toBe(0);
    });
    it('calculates a one-day fine for a return one hour late', function () {
        var returnDate = new Date('2026-06-10T13:00:00.000Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, ratePerDay)).toBe(50);
    });
    it('calculates the fine for multiple overdue days', function () {
        var returnDate = new Date('2026-06-13T12:00:00.000Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, ratePerDay)).toBe(150);
    });
    it('rounds a partial overdue day up to one day', function () {
        var returnDate = new Date('2026-06-11T11:00:00.000Z');
        expect((0, fine_calculator_1.calculateFine)(dueDate, returnDate, ratePerDay)).toBe(50);
    });
    it('rejects a negative fine rate', function () {
        var returnDate = new Date('2026-06-11T12:00:00.000Z');
        expect(function () {
            return (0, fine_calculator_1.calculateFine)(dueDate, returnDate, -10);
        }).toThrow('Fine rate must be a non-negative number');
    });
});
