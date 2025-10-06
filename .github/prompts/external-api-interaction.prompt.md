---
mode: 'agent'
description: 'Interact with external REST APIs in a Next.js project.'
---
Your goal is to help me interact with external REST APIs in a secure, efficient, and maintainable way, following the best practices of the Next.js App Router.

## Choosing the Right Strategy

*   **For fetching data to display in a component (GET requests):** Use `fetch` directly within a Server Component.
*   **For mutating data (POST, PUT, DELETE requests):** Use a Server Action.
*   **For creating a backend endpoint that can be called from the client or a third-party service:** Use a Route Handler.

## Rules for Fetching Data in Server Components

*   **Use `fetch`:** Use the native `fetch` API, which is extended by Next.js for caching.
*   **Error Handling:** Always check if the request was successful with `if (!res.ok) { ... }` and throw an error to be caught by an error boundary (`error.tsx`).
*   **Caching:**
    *   By default, `fetch` requests are cached. To control this, use the `next` option: `fetch('...', { next: { revalidate: 3600 } })` for time-based revalidation.
    *   To opt-out of caching, use `fetch('...', { cache: 'no-store' })`.
*   **Security:** Store any API keys in environment variables (`.env.local`) and access them with `process.env.MY_API_KEY`. Never expose them to the client.

## Rules for Mutating Data with Server Actions

*   **Directive:** Start the file or function with the `'use server'` directive.
*   **File Location:** Place Server Actions in a dedicated file, such as `src/lib/actions.ts`.
*   **HTTP Method:** Use the `method` property in the `fetch` options to specify `POST`, `PUT`, or `DELETE`.
*   **Data Payload:** Send data in the `body` of the `fetch` request, usually as a JSON string.
*   **Revalidation:** After a successful mutation, revalidate the relevant data cache using `revalidatePath('/')` or `revalidateTag('my-tag')` to ensure the UI is updated.

## Rules for Client-Side API Calls

*   **Centralize Logic:** For client-side data fetching, consider creating a custom hook (e.g., `useApi`) to centralize API call logic, including handling loading states, errors, and data fetching.
*   **User Feedback:** Ensure that async actions on the client provide clear user feedback, such as loading indicators (spinners, skeletons) and user-friendly error messages.

---

**My Request:**

${input:q:I need to create a Server Action that creates a new product by sending a POST request to the `/api/products` endpoint of an external API. The action should take the product name as an argument and revalidate the `/products` page after a successful creation.}
