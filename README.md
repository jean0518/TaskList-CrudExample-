# TaskList-CrudExample-
CRUD app built with React, TypeScript and Vite to learn REST API consumption. Includes full CRUD, form validation, environment variable security, and a roadmap for database, auth, and backend.

---

## Tech stack

| Technology | Purpose |
|---|---|
| React 19 | UI and components |
| TypeScript | Static typing |
| Vite | Bundler and dev server |
| React Hook Form + Zod | Form handling and validation |
| Custom CSS | Interface styling |

---

## What I learned

- **API consumption with `fetch`**: Implemented a service layer (`src/services/todoService.ts`) that centralizes all HTTP calls with structured error handling.
- **TypeScript typing**: Defined interfaces (`ApiResponse<T>`, `Todo`, `CreateTodoData`) to model API responses and domain data, eliminating the use of `any`.
- **Layered architecture**: Separated concerns into `services` (API), `types` (models), `constants` (config), and `components` (UI).
- **Environment variables with Vite**: Moved the API URL to `VITE_API_BASE_URL` using `import.meta.env`, with runtime validation and `.env.example` as a safe template.
- **Git security**: Configured `.gitignore` to exclude `.env` and credential files.

---

## Current features

- **Full CRUD**: Create, read, update, and delete tasks.
- **External API consumption**: The app connects to MockAPI as a simulated backend.
- **Error handling**: Every API call returns an `ApiResponse<T>` with `success` or `error` status.
- **Controlled forms**: Uses `react-hook-form` with Zod validation schemas.
- **Delete confirmation**: Confirmation dialog with `react-confirm-alert`.

---

## How to run

```bash
# 1. Clone the repository
git clone https://github.com/your-username/CRUDExample.git

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Edit .env with the actual API URL

# 4. Start development server
npm run dev
```

---

## Project structure

```
src/
├── components/       # React components (forms, tables, etc.)
├── constants/        # Configuration (base URL, endpoints)
├── hooks/            # Custom hooks
├── models/           # Business logic
├── pages/            # Main views/pages
├── services/         # API layer (todoService.ts)
├── styles/           # CSS styles
└── types/            # TypeScript interfaces and types
```

---

## Future roadmap

### Real database
Replace MockAPI with a persistent database (PostgreSQL or MongoDB) backed by a custom backend.

### Authentication system
- User registration and login.
- Protected routes based on authentication.
- Secure password storage (hash + salt).

### Custom API backend
Build a backend server with Node.js (Express/Fastify) or .NET that:
- Exposes CRUD endpoints with authentication.
- Connects to the real database.
- Handles per-user authorization (each user sees only their tasks).

### Deployment
Deploy frontend + backend to production (Vercel, Railway, or similar).

---

## License

MIT
