# Integrating SQL Server with Your Next.js Project using Prisma

This guide builds upon the `foundation-next-js-project.md` and explains how to connect your Next.js application to a Microsoft SQL Server database using Prisma. Prisma is a modern, type-safe ORM that makes database access simple and secure.

## 1. Installation

First, install the Prisma CLI as a development dependency:

```bash
npm install -D prisma
```

Then, install the Prisma Client:

```bash
npm install @prisma/client
```

## 2. Prisma Setup

### a. Initialize Prisma

Run the following command to initialize Prisma in your project:

```bash
npx prisma init
```

This command creates a new `prisma` directory with a `schema.prisma` file and a `.env` file in your project root to store the database connection string.

### b. Configure for SQL Server

Open the `prisma/schema.prisma` file and set the `provider` to `sqlserver`:

```prisma
datasource db {
  provider = "sqlserver"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

### c. Define Your Schema

Define your database models in the `schema.prisma` file. For example, a simple `User` and `Post` model:

```prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
  posts Post[]
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
}
```

### d. Set Database URL

Add your SQL Server connection string to the `.env` file:

```
DATABASE_URL="sqlserver://user:password@host:port;database=dbname"
```

### e. Run Initial Migration

Run the following command to create the tables in your database based on your schema:

```bash
npx prisma migrate dev --name init
```

This will also generate the Prisma Client based on your schema.

## 3. Create a Singleton Prisma Client

To avoid creating too many connections to your database in a serverless environment, it's a best practice to create a single, shared instance of the Prisma Client. Create a new file `src/lib/db.ts`:

```typescript
import { PrismaClient } from '@prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalThis.prisma = db;
```

## 4. Create a Data Access Layer

To ensure a clear separation of concerns, all database logic should be kept out of your components. Create a data access layer in `src/lib/data.ts` to house your database queries.

```typescript
import { db } from './db';

export async function getPosts() {
  return db.post.findMany({
    where: { published: true },
    include: { author: true },
  });
}

export async function createPost(title: string, content: string, authorEmail: string) {
  return db.post.create({
    data: {
      title,
      content,
      author: { connect: { email: authorEmail } },
    },
  });
}
```

## 5. Using the Data Access Layer

You can now import and use these functions in your Server Components or Server Actions.

**Example:** Displaying posts in `src/app/posts/page.tsx`.

```tsx
import { getPosts } from '@/lib/data';

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-8">Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="mb-4">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p>By {post.author.name}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

## 6. Security and Best Practices

*   **Environment Variables:** Your `DATABASE_URL` is a secret and should never be committed to version control. The `.env` file is ignored by default.
*   **Connection Management:** The singleton pattern in `src/lib/db.ts` is crucial for managing database connections efficiently in a serverless environment like Vercel.
*   **Separation of Concerns:** By using a data access layer, you keep your database logic separate from your UI, making your application easier to maintain and test.
*   **Server-Side Only:** All database access should happen on the server (in Server Components, Route Handlers, or Server Actions). Prisma will cause an error if you try to import it into a Client Component.
