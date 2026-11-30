"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var adapter_pg_1 = require("@prisma/adapter-pg");
var bcrypt = require("bcrypt");
var adapter = new adapter_pg_1.PrismaPg({
    connectionString: process.env.DATABASE_URL,
});
var prisma = new client_1.PrismaClient({
    adapter: adapter,
});
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var hashedPassword, adminUser, patronUser, sciFi, fantasy, mystery, history, booksData, _i, booksData_1, book, sampleBook;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('🌱 Starting database seeding...');
                    // Clean existing data for a clean seed run
                    return [4 /*yield*/, prisma.review.deleteMany()];
                case 1:
                    // Clean existing data for a clean seed run
                    _a.sent();
                    return [4 /*yield*/, prisma.book.deleteMany()];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, prisma.genre.deleteMany()];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, prisma.user.deleteMany()];
                case 4:
                    _a.sent();
                    return [4 /*yield*/, bcrypt.hash('password123!', 10)];
                case 5:
                    hashedPassword = _a.sent();
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                email: 'librarian@library.com',
                                name: 'Head Librarian',
                                password: hashedPassword,
                                role: client_1.Role.LIBRARIAN,
                            },
                        })];
                case 6:
                    adminUser = _a.sent();
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                email: 'patron@library.com',
                                name: 'Book Enthusiast',
                                password: hashedPassword,
                                role: client_1.Role.PATRON,
                            },
                        })];
                case 7:
                    patronUser = _a.sent();
                    return [4 /*yield*/, prisma.genre.create({ data: { name: 'Science Fiction' } })];
                case 8:
                    sciFi = _a.sent();
                    return [4 /*yield*/, prisma.genre.create({ data: { name: 'Fantasy' } })];
                case 9:
                    fantasy = _a.sent();
                    return [4 /*yield*/, prisma.genre.create({ data: { name: 'Mystery' } })];
                case 10:
                    mystery = _a.sent();
                    return [4 /*yield*/, prisma.genre.create({ data: { name: 'History' } })];
                case 11:
                    history = _a.sent();
                    booksData = [
                        // Science Fiction (4 books)
                        { title: 'Dune', author: 'Frank Herbert', publishedYear: 1965, isbn: '978-0441172719', genreId: sciFi.id },
                        { title: 'Neuromancer', author: 'William Gibson', publishedYear: 1984, isbn: '978-0441569595', genreId: sciFi.id },
                        { title: 'Foundation', author: 'Isaac Asimov', publishedYear: 1951, isbn: '978-0553293357', genreId: sciFi.id },
                        { title: 'Snow Crash', author: 'Neal Stephenson', publishedYear: 1992, isbn: '978-0553380958', genreId: sciFi.id },
                        // Fantasy (4 books)
                        { title: 'The Hobbit', author: 'J.R.R. Tolkien', publishedYear: 1937, isbn: '978-0547928227', genreId: fantasy.id },
                        { title: 'The Way of Kings', author: 'Brandon Sanderson', publishedYear: 2010, isbn: '978-0765326357', genreId: fantasy.id },
                        { title: 'Name of the Wind', author: 'Patrick Rothfuss', publishedYear: 2007, isbn: '978-0756404748', genreId: fantasy.id },
                        { title: 'Mistborn: The Final Empire', author: 'Brandon Sanderson', publishedYear: 2006, isbn: '978-0765350381', genreId: fantasy.id },
                        // Mystery (4 books)
                        { title: 'The Hound of the Baskervilles', author: 'Arthur Conan Doyle', publishedYear: 1902, isbn: '978-0140437867', genreId: mystery.id },
                        { title: 'Gone Girl', author: 'Gillian Flynn', publishedYear: 2012, isbn: '978-0307588371', genreId: mystery.id },
                        { title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', publishedYear: 2005, isbn: '978-0307454546', genreId: mystery.id },
                        { title: 'Big Little Lies', author: 'Liane Moriarty', publishedYear: 2014, isbn: '978-0399167065', genreId: mystery.id },
                        // History (5 books)
                        { title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', publishedYear: 2011, isbn: '978-0062316097', genreId: history.id },
                        { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', publishedYear: 1997, isbn: '978-0393317558', genreId: history.id },
                        { title: 'A People’s History of the United States', author: 'Howard Zinn', publishedYear: 1980, isbn: '978-0062397348', genreId: history.id },
                        { title: 'The Silk Roads', author: 'Peter Frankopan', publishedYear: 2015, isbn: '978-1101946336', genreId: history.id },
                        { title: 'The Wright Brothers', author: 'David McCullough', publishedYear: 2015, isbn: '978-1501125102', genreId: history.id },
                    ];
                    _i = 0, booksData_1 = booksData;
                    _a.label = 12;
                case 12:
                    if (!(_i < booksData_1.length)) return [3 /*break*/, 15];
                    book = booksData_1[_i];
                    return [4 /*yield*/, prisma.book.create({ data: book })];
                case 13:
                    _a.sent();
                    _a.label = 14;
                case 14:
                    _i++;
                    return [3 /*break*/, 12];
                case 15: return [4 /*yield*/, prisma.book.findFirst({ where: { title: 'Dune' } })];
                case 16:
                    sampleBook = _a.sent();
                    if (!sampleBook) return [3 /*break*/, 18];
                    return [4 /*yield*/, prisma.review.create({
                            data: {
                                rating: 5,
                                comment: 'An absolute masterpiece of science fiction world-building!',
                                bookId: sampleBook.id,
                                userId: patronUser.id,
                            },
                        })];
                case 17:
                    _a.sent();
                    _a.label = 18;
                case 18:
                    console.log('✅ Seeding finished successfully.');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
