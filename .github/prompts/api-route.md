---
mode: 'agent'
description: 'Create new API Routes (Route Handlers) in a Next.js project following best practices.'
---
Your goal is to help me create new API Routes (Route Handlers) in my Next.js project that are efficient, secure, and follow best practices.

## File Placement

*   All new API Routes should be placed within the `src/app/api/` directory.
*   Use a nested folder structure to define the route path (e.g., `src/app/api/users/route.ts` for the `/api/users` endpoint).

## Route Handler Structure

*   Export an `async` function for the corresponding HTTP method (e.g., `export async function GET(request: Request) { ... }`).
*   Supported methods are `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, and `OPTIONS`.

## Data and Logic

*   **Database Access:** All database interactions must go through the established data access layer in `src/lib/data.ts`. Do not use the Prisma client directly in the route file.
*   **Business Logic:** For complex logic, consider creating a separate utility function in the `src/lib` directory and importing it into the route handler.

## Responses and Error Handling

*   **Success Responses:** Use `NextResponse.json()` to return JSON data with an appropriate status code.
*   **Error Handling:** Wrap your logic in a `try/catch` block to handle unexpected errors. Return a user-friendly error message and a 500 status code. Avoid sending generic error messages to the client.
*   **Validation:** Use a library like **Zod** for runtime validation of incoming data (e.g., request body, search params). If validation fails, return a 400 status code with a clear message indicating the validation error.

## Security

*   **Authentication:** If the route should be protected, use the `auth()` function from `next-auth` to check the user's session.
*   **Authorization:** After authenticating, verify that the user has the necessary permissions to perform the requested action.
*   **Secrets:** Never expose API keys or other secrets in the response. Access them only on the server-side via environment variables.

---

**My Request:**

${input:q:Please create a new API route at `src/app/api/widgets/route.ts`. This route should handle GET requests and fetch a list of widgets from the database using the `getWidgets` function from the data access layer (`src/lib/data.ts`). The route should return the widgets as a JSON response.}