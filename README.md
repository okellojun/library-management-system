# Open Shelf Library Management System

Open Shelf is a full-stack library catalogue built using NestJS, Prisma, PostgreSQL, React and Vite.

## Features

- Browse and search the library catalogue.
- Filter books by genre.
- View individual book details.
- Maintain a reading list.
- Persist reading lists using localStorage.
- Register and authenticate users.
- Store JWT authentication tokens.
- Protect routes requiring authentication.
- Submit space-booking requests through a controlled form.

## Project Structure

```text
library-management-system/
├── api/
│   ├── prisma/
│   └── src/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── lib/
│       └── pages/
├── docs/
└── README.md
```

## Installation

### Backend

```bash
cd api
npm install
```

Configure the PostgreSQL database and environment variables in `api/.env`.

Example:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/library_db?schema=public"
JWT_SECRET="your-secret-key"
```

Run:

```bash
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

The backend runs at:

`http://localhost:3000`

### Frontend

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

## Reading List Context

The ReadingListContext provides global reading-list state.

Supported reducer actions:

- ADD_BOOK
- REMOVE_BOOK
- CLEAR_LIST

The reading list is restored from and saved to browser localStorage.

## Authentication

The login page sends credentials to:

`POST /auth/login`

The registration page sends credentials to:

`POST /auth/register`

The returned JWT is stored in localStorage under the key `token`.

ProtectedRoute redirects unauthenticated users to `/login`.

## Space Booking

The booking page contains:

- Space dropdown.
- Booking date.
- Start time.
- End time.

The booking request is submitted to:

`POST /spaces/bookings`

The request includes the JWT bearer token.

**Backend note:** The supplied backend does not yet implement the spaces booking endpoint. A corresponding API module and database model are needed for persistent bookings.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register an account |
| POST | /auth/login | Authenticate a user |
| GET | /books | Retrieve books |
| GET | /books/:id | Retrieve book details |
| GET | /genres | Retrieve genres |
| POST | /spaces/bookings | Booking integration target |

## Security Notes

- JWT authentication protects restricted client routes.
- Authenticated requests include a Bearer token.
- Never expose database credentials in frontend environment variables.
- Use HTTPS in production.

## Future Improvements

- Synchronize reading lists with user accounts.
- Merge guest reading lists after login.
- Implement persistent space bookings.
- Add booking availability checks.
- Add booking history and cancellation.
