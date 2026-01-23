# Next.js Project

This is a Next.js project bootstrapped with `create-next-app`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open http://localhost:3000 with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses `next/font` to automatically optimize and load Geist, a new font family for Vercel.

---

## Database Setup (Prisma + PostgreSQL)

This project uses Prisma ORM (`6.16.3`) with PostgreSQL.

### 1. Install Dependencies

```bash
npm install @prisma/client@6.16.3
npm install prisma@6.16.3 --save-dev
npm install tsx@4.20.0 --save-dev
```

### 2. Initialize Prisma

```bash
npx prisma init
```

This creates:

```
prisma/schema.prisma
prisma/migrations/
.env
```

Configure your `.env`:

```
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
```

### 3. Apply Migrations

```bash
npx prisma migrate dev
```

Generates migration files and applies schema changes to your database.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

Builds the typed Prisma Client into your project (used to query the DB).

### 5. Explore the Database with Studio

```bash
npx prisma studio
```

Opens Prisma Studio, a browser-based GUI for viewing and editing data.

---

## Learn More

To learn more about Next.js, take a look at the following resources:

- https://nextjs.org/docs
- https://nextjs.org/learn

You can check out the Next.js GitHub repository for feedback and contributions.

---

## Deploy on Vercel

Deploy easily using the Vercel Platform:

https://vercel.com/new

For more information, refer to:

https://nextjs.org/docs/app/building-your-application/deploying
