# Error Handling in Your Next.js Project

This guide explains how to handle errors gracefully in your Next.js application using the built-in conventions of the App Router.

## 1. Introduction

Robust error handling is crucial for a good user experience. Next.js provides a mechanism to catch errors at different levels of your application and display custom error UIs.

## 2. The `error.js` File

The `error.js` file convention allows you to create a custom UI to handle unexpected runtime errors within a specific route segment and all its nested children.

*   **How it works:** It creates a React Error Boundary that wraps the page component.
*   **Requirement:** An `error.js` file **must** be a Client Component (`"use client"`).

**Example:** Create an `error.js` file in `src/app/dashboard/error.tsx`:

```tsx
"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({ 
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // You can log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}
```

This component will be displayed whenever an error occurs in the `dashboard` route or any of its children. The component receives two props:

*   `error`: An instance of the `Error` object.
*   `reset`: A function to re-render the page component, which can be used to attempt recovery from the error.

## 3. The `global-error.js` File

To create a global error UI for your entire application, you can create a `global-error.js` file in the root of your `app` directory (`src/app/global-error.tsx`). This will handle errors in the root layout.

**Important:** The `global-error.js` UI replaces the root layout when it's active, so it needs to define its own `<html>` and `<body>` tags.

## 4. Handling "Not Found" Errors

### a. The `not-found.js` File

You can create a custom UI for 404 errors by creating a `not-found.js` file. This file is rendered when the `notFound()` function is thrown or when a URL is visited that doesn't match any route.

**Example:** Create a `not-found.js` file in `src/app/not-found.tsx`:

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Not Found</h2>
      <p>Could not find the requested resource</p>
      <Link href="/" className="mt-4 text-blue-500 hover:underline">
        Return Home
      </Link>
    </div>
  );
}
```

### b. The `notFound()` Function

You can programmatically trigger a "not found" state from a Server Component by calling the `notFound()` function from `next/navigation`.

**Example:** In a page that fetches a user by ID.

```tsx
import { notFound } from "next/navigation";

async function getUser(id: string) {
  const res = await fetch(`https://api.example.com/users/${id}`);
  if (!res.ok) {
    return undefined;
  }
  return res.json();
}

export default async function Profile({ params }: { params: { id: string } }) {
  const user = await getUser(params.id);

  if (!user) {
    notFound();
  }

  // ... render user profile
}
```

## 5. Error Handling in Server-Side Code

For server-side code like Server Actions or Route Handlers, you should use standard `try/catch` blocks to handle errors.

**Example:** In a Server Action.

```typescript
"use server";

export async function updateUser(userId: string, formData: FormData) {
  try {
    // ... update user in the database
  } catch (error) {
    // Handle the error, e.g., return an error message
    return { message: "Failed to update user." };
  }
}
```
