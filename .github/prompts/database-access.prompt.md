---
mode: 'agent'
description: 'Add new database query functions to the data access layer in a Next.js project using Prisma.'
---
Your goal is to help me add new functions to the data access layer in `src/lib/data.ts`. These functions should be well-typed, efficient, and secure.

## File Placement

*   All new database query functions should be added to the `src/lib/data.ts` file.

## Function Structure

*   All functions should be `async` and exported.
*   Use the singleton Prisma client instance imported from `src/lib/db.ts` for all database queries.
*   Use descriptive function names that clearly indicate what the function does (e.g., `getUsers`, `createPost`).

## Typing

*   Use Prisma's generated types to ensure type safety for function arguments and return values.
*   For complex return types, you can create custom types in the `src/types` directory.

## Error Handling

*   Wrap your database queries in a `try/catch` block to handle potential errors.
*   Log errors for debugging purposes, but be careful not to expose sensitive information.
*   Return `null` or throw a custom error to be handled by the calling function (e.g., in a Server Action or API Route).

## Best Practices

*   **Select Specific Fields:** Only select the fields you need from the database to minimize data transfer.
*   **Use Relations:** Use Prisma's `include` or `select` options to efficiently query related data.
*   **Separation of Concerns:** These functions should only contain database logic. Any business logic should be handled in the calling function.

---

**My Request:**

${input:q:I need to fetch all active users from the database. Please add a new function called `getActiveUsers` to the data access layer at `src/lib/data.ts`. This function should use the Prisma client to query the database for all users where the `isActive` property is `true`.}