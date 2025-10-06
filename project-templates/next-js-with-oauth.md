# Integrating OAuth with Your Next.js Project

This guide builds upon the `foundation-next-js-project.md` and explains how to add OAuth authentication to your Next.js application. We will use `Auth.js` (formerly NextAuth.js), a flexible, open-source authentication library that helps avoid vendor lock-in.

## 1. Installation

First, install `next-auth`:

```bash
npm install next-auth@beta
```

## 2. Environment Variables

Create a `.env.local` file in the root of your project and add the following variables. We will use GitHub as an example provider.

```
AUTH_SECRET="your-secret-here"
AUTH_GITHUB_ID="your-github-id-here"
AUTH_GITHUB_SECRET="your-github-secret-here"
```

*   `AUTH_SECRET`: A secret key to encrypt the session. You can generate one with `openssl rand -base64 32`.
*   `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET`: Your GitHub OAuth application credentials. You can get these by creating a new OAuth App on GitHub.

## 3. Configure Auth.js

Create a new file at `src/lib/auth.ts` to configure `Auth.js`:

```typescript
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],
});
```

## 4. Create the API Route

Create a new API route at `src/app/api/auth/[...nextauth]/route.ts` to handle authentication requests:

```typescript
import { handlers } from "@/lib/auth";
export const { GET, POST } = handlers;
```

## 5. UI Integration

### a. Session Provider

To make the session available throughout your application, create a session provider in `src/components/session-provider.tsx`:

```tsx
"use client";

import { SessionProvider as Provider } from "next-auth/react";

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return <Provider>{children}</Provider>;
}
```

Then, wrap your root layout in `src/app/layout.tsx` with the `SessionProvider`:

```tsx
import { SessionProvider } from "@/components/session-provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
```

### b. Login and Logout Buttons

Create a new component `src/components/auth-buttons.tsx` for login and logout buttons:

```tsx
"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function AuthButtons() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="flex items-center gap-4">
        <p>{session.user?.name}</p>
        <Button onClick={() => signOut()}>Sign out</Button>
      </div>
    );
  }

  return <Button onClick={() => signIn("github")}>Sign in with GitHub</Button>;
}
```

You can then add this component to your `Header.tsx` or any other part of your UI.

### c. Protecting Pages

You can protect pages by checking the session in a Server Component. For example, in `src/app/dashboard/page.tsx`:

```tsx
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {session.user?.name}!</p>
    </div>
  );
}
```

## 6. Database Integration (Recommended)

By default, `Auth.js` uses JWT for session management. For production applications, it is highly recommended to use a database to store user data and sessions. `Auth.js` provides adapters for many popular databases.

To use a database, you would:

1.  Install the appropriate adapter package (e.g., `@auth/drizzle-adapter` for Drizzle ORM).
2.  Configure the adapter in `src/lib/auth.ts`.
3.  Set up your database schema.

Using a database gives you more control over your user data and enables features like email/password authentication, magic links, and more.
