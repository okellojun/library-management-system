A full-stack library catalogue project with a NestJS, Prisma, and PostgreSQL API and a React patron-facing catalogue. Patrons can browse books, search by title or author, filter by genre, sort the current results, and open an individual book record.

## Project structure

```text
library-management-system/
├── api/                  # NestJS REST API and Prisma schema/seed
├── client/               # React + Vite catalogue application
│   ├── src/
│   │   ├── components/   # SearchBar, BookCard, BookGrid
│   │   ├── lib/          # Shared API request helper
│   │   └── pages/        # HomePage and BookDetail
│   ├── .env              # Local API URL (Vite)
│   └── .env.example     # Environment template
├── docs/                 # API request collection
└── prisma/               # Root Prisma migrations
```

## Requirements

- Node.js 18 or later and npm
- PostgreSQL
- A database configured for the API's Prisma connection

## 1. Configure and run the API

From the repository root:

```bash
cd api
cp .env.example .env
```

Set `DATABASE_URL` in `api/.env` to your PostgreSQL connection string. For example:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/library_db?schema=public"
```

Install dependencies and prepare the database using the Prisma configuration for this repository:

```bash
npm install
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

The API listens on `http://localhost:3000` by default and enables CORS. The seed script creates sample genres and books, as well as demo accounts. It clears existing reviews, books, genres, and users before reseeding, so do not run it against data you need to preserve.

## 2. Configure and run the React client

Open a second terminal from the repository root:

```bash
cd client
npm install
```

The local `client/.env` is configured for the default API address:

```env
VITE_API_URL=http://localhost:3000
```

If the API runs elsewhere, change `VITE_API_URL` to its base URL. The same setting is documented in `client/.env.example`. Restart Vite after changing environment variables.

Start the development server:

```bash
npm run dev
```

Vite serves the application at `http://localhost:5173` by default. To create and locally preview a production build:

```bash
npm run build
npm run preview
```

## Patron catalogue features

### Catalogue browsing

- The home page retrieves books from `GET /books` and genres from `GET /genres`.
- Books are displayed in a responsive card grid. Each card shows the title, author, publication year when available, genre, and number of copies.
- Selecting a card opens its detail route at `/books/:id`.
- Genre filtering uses the API's `genreId` query parameter.

### Search

- Search covers both book title and author through the API's `search` query parameter.
- Input is debounced by 350 ms to avoid issuing a request for every keystroke.
- The debounce timer is cleared when the input changes or the component unmounts.

### Sorting and pagination

- Results can be sorted alphabetically by title or author on the current API result page.
- The API's `page` and `limit` parameters are used for pagination (12 books per page in the client).
- Changing the search term or genre filter returns the catalogue to page one.

### Detail page

- React Router reads the book ID from `/books/:id` with `useParams()`.
- The page requests `GET /books/:id` and presents the book's genre, publication year, ISBN, and copy count.

### Loading and error handling

- Skeleton cards are shown while catalogue results load.
- Detail pages have a loading placeholder.
- Empty search/filter results show a clear empty state.
- API/network errors are surfaced with a retry action on the catalogue and a return-to-catalogue path on the detail page.
- Fetch requests are cancelled on cleanup to prevent stale responses from replacing newer results.

## API contract used by the client

| Method | Endpoint | Purpose | Response shape used |
|---|---|---|---|
| `GET` | `/books?genreId=&search=&page=&limit=` | List and filter books | `{ data: Book[], meta: { total, page, limit, totalPages } }` |
| `GET` | `/books/:id` | Retrieve one book | `Book` |
| `GET` | `/genres` | Populate genre filter | `Genre[]` |

The API's book list and detail endpoints include the related `genre` object. A book includes `id`, `title`, `author`, optional `publishedYear`, optional `isbn`, `totalCopies`, `genreId`, and `genre`.

## Notes

- The public catalogue endpoints do not require authentication. The existing API protects librarian-only create, update, and delete operations with JWT and role guards.
- `client/.env` is a local development setting. Use environment-specific values for deployment and do not put database credentials or secrets in Vite variables; Vite variables are exposed to browser code.
- The catalogue uses typographic CSS book-cover artwork because the API's Book model does not currently expose a cover-image URL.

## Existing data-layer work

The backend uses a normalized `Book`–`Genre` relation and includes the `Review` model as a stretch feature. See `api/prisma/schema.prisma`, the migration history, and `api/prisma/seed.ts` for the database model and sample records.