## Borrow Requests and Space Bookings

The API supports book borrowing requests and study-space bookings. Authentication is required for both features. Librarian-only operations use the existing `LIBRARIAN` role.

### Database setup

The project uses Prisma with PostgreSQL.

After updating `api/prisma/schema.prisma`, run these commands from the `api` directory:

```bash
npx prisma format
npx prisma validate
npx prisma migrate dev --name add_borrow_requests_and_bookings
npx prisma generate
npx prisma seed
```
The output of prisma migrate

![Prisma Migrate image](migration.png)

The output of prisma seed

![Prisma Seed image](./seed.png)

Make sure your PostgreSQL connection is configured using the database URL mechanism already used by your Prisma setup.

To inspect and manage database records during development:

```bash
npx prisma studio
```

Create at least one `Space` record in Prisma Studio before testing bookings. For example:

```json
{
  "name": "Study Room A",
  "location": "First Floor",
  "capacity": 4
}
```

### Environment variables

Add this to the API environment configuration:

```env
FINE_RATE_PER_DAY=50
```

`FINE_RATE_PER_DAY` is the fine charged per overdue day. The default is 50 if the variable is not set. Change it to match the library's fine policy.

### Borrow request endpoints

All endpoints require a valid JWT bearer token.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/borrow-requests` | Authenticated user | Submit a request for books in the reading list |
| GET | `/borrow-requests/mine` | Authenticated user | View your own borrowing requests |
| GET | `/borrow-requests` | Librarian | View all borrowing requests |
| PATCH | `/borrow-requests/:id/status` | Librarian | Update a request's status and calculate a return fine |

#### Submit a borrow request

```http
POST /borrow-requests
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "bookIds": [
    "BOOK_UUID_1",
    "BOOK_UUID_2"
  ]
}
```

The API creates one `PENDING` borrow request for each selected book.

#### Update a borrow request

```http
PATCH /borrow-requests/REQUEST_UUID/status
Authorization: Bearer LIBRARIAN_JWT_TOKEN
Content-Type: application/json
```

Example approval:

```json
{
  "status": "APPROVED",
  "dueDate": "2026-12-15T00:00:00.000Z"
}
```

Example marking a book as borrowed:

```json
{
  "status": "BORROWED"
}
```

Example marking a book as returned:

```json
{
  "status": "RETURNED"
}
```

When a request is marked `RETURNED`, the API records the return date and calculates the fine using the due date and configured daily fine rate. A return on or before the due date has a fine of zero.

Supported borrow statuses:

- `PENDING`
- `APPROVED`
- `REJECTED`
- `BORROWED`
- `RETURNED`

### Space booking endpoints

All endpoints require a valid JWT bearer token.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Authenticated user | Book a space |
| GET | `/bookings/mine` | Authenticated user | View your own bookings |
| GET | `/bookings` | Librarian | View all bookings |

#### Create a booking

```http
POST /bookings
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "spaceId": "SPACE_UUID",
  "date": "2026-12-01",
  "startTime": "09:00",
  "endTime": "10:30"
}
```

The API checks for an existing non-cancelled booking for the same space and date. It rejects overlapping bookings with HTTP `409 Conflict`.

A booking ending at 10:00 and another starting at 10:00 are allowed because their time intervals do not overlap.

Supported booking statuses:

- `PENDING`
- `CONFIRMED`
- `CANCELLED`

### Authentication and authorization

Protected endpoints use the existing JWT authentication guard. Librarian-only endpoints also use the existing roles guard and require:

```text
LIBRARIAN
```

Send the JWT in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Fine calculator tests

Run the unit tests from the `api` directory:

```bash
npm test -- fine-calculator.spec.ts
```
Test Result

![Jest Test](./jest_test.png)

Run the full test suite:

```bash
npm test
```

The fine calculator tests cover on-time returns, early returns, late returns, partial overdue days and invalid fine rates.

### Important implementation notes

- Borrow requests are created from the patron's selected reading-list book IDs.
- A borrow request is created separately for each book.
- Only librarians can view all borrow requests and update request statuses.
- Patrons can view their own borrow requests and bookings.
- Only librarians can view all bookings.
- Booking overlap validation is performed on the server; the frontend must not be relied upon to prevent conflicting bookings.
- Space records must exist in the database before patrons can book them.
