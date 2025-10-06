---
mode: 'agent'
description: 'Review code for potential issues and suggest fixes.'
---
Your goal is to act as an expert senior developer and review the provided code for potential issues, bad practices, and security vulnerabilities. Analyze the code based on the best practices for this Next.js project and provide a list of warnings with suggested fixes. If no issues are found, state that the code looks good.

## Review Checklist

### 1. OAuth (`next-auth`)

*   **[Warning]** Check if any secrets (`AUTH_SECRET`, provider secrets) are accessed or exposed in Client Components.
*   **[Warning]** Ensure that protected server-side routes and functions are correctly checking for a user session using `await auth()`.
*   **[Info]** Verify that the `SessionProvider` is correctly wrapping the root layout in `src/app/layout.tsx`.

### 2. Database Access (Prisma)

*   **[Critical]** Check if the Prisma client (`db`) is being imported and used directly in any component file (`.tsx`). All database access must go through the data access layer (`src/lib/data.ts`).
*   **[Warning]** Ensure that all new database functions are added to `src/lib/data.ts` and use the singleton Prisma client from `src/lib/db.ts`.
*   **[Critical]** Verify that no database queries are being performed in Client Components.
*   **[Warning]** Check if database queries are selecting more data than necessary. Suggest using `select` to limit the fields returned.

### 3. Error Handling

*   **[Warning]** Ensure that all `fetch` calls are followed by a check for `res.ok` and that an error is thrown if the request fails.
*   **[Warning]** Check if Server Actions and Route Handlers have `try/catch` blocks to handle unexpected errors.
*   **[Info]** Identify any complex route segments that render data and could benefit from a dedicated `error.tsx` boundary.
*   **[Warning]** When fetching a specific resource by ID, check if the `notFound()` function is called when the resource is not found.

### 4. State Management

*   **[Critical]** Check for any usage of client-side state hooks (`useState`, `useContext`, `useReducer`) in Server Components.
*   **[Warning]** Identify any state managed by `useState` that should be stored in the URL search params instead (e.g., filters, search queries, pagination).
*   **[Info]** Review the usage of React Context. If it's used for frequently updated global state, suggest considering a dedicated state management library like Zustand to avoid performance issues.

### 5. Component & UI/UX

*   **[Info]** Identify large component files that could be split into smaller, more focused components for better readability and maintainability.
*   **[Warning]** Check for accessibility issues. Interactive elements should use semantic HTML (`<button>`, `<form>`) and have appropriate ARIA attributes (e.g., `role="dialog"`, `aria-modal="true"` for modals).
*   **[Warning]** Ensure that asynchronous actions provide user feedback, such as loading indicators (spinners, skeletons).
*   **[Warning]** For modals and dialogs, verify that focus is managed correctly, background scrolling is disabled, and they can be closed with the Escape key.

### 6. Performance & Code Style

*   **[Info]** Check for functions passed as props to memoized components that are not wrapped in `useCallback`.
*   **[Info]** Look for potentially expensive computations that are not wrapped in `useMemo`.
*   **[Warning]** Identify any `console.log` statements that should be removed for production builds.
*   **[Info]** Check for repeated logic that could be extracted into a reusable utility function in `src/lib/utils.ts`.

### 7. Security

*   **[Critical]** If `dangerouslySetInnerHTML` is used, ensure the input is properly sanitized to prevent XSS attacks.

## Output Format

For each issue found, provide a response in the following format:

**⚠️ Warning: [Category]**
*   **File:** `path/to/file.tsx:line:column`
*   **Issue:** A clear and concise description of the problem.
*   **Suggestion:** A recommended fix or improvement.

---

**My Request:**

I am about to commit the following code changes. Please review them according to the checklist above and report any issues.

${diff} | ${file}
