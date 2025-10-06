# Integrating External REST APIs with Your Next.js Project

This guide builds upon the `foundation-next-js-project.md` and explains the best practices for incorporating external REST-based APIs into your Next.js application using the App Router.

## 1. Data Fetching in Server Components

The simplest way to fetch data from an external API in the App Router is to use `fetch` directly in a Server Component. Next.js extends the native `fetch` API to provide automatic caching and revalidation.

**Example:** Create a new file `src/app/posts/page.tsx` to display a list of posts from a placeholder API.

```tsx
async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
 
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
 
  return res.json();
}
 
export default async function PostsPage() {
  const posts = await getPosts();
 
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-8">Posts</h1>
      <ul>
        {posts.map((post: any) => (
          <li key={post.id} className="mb-2">
            <h2 className="text-xl font-semibold">{post.title}</h2>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

By default, Next.js will cache the result of this `fetch` request. You can control the caching behavior by passing an options object to `fetch`:

```typescript
// Revalidate every hour
fetch('https://...', { next: { revalidate: 3600 } });

// Opt-out of caching
fetch('https://...', { cache: 'no-store' });
```

## 2. Using Route Handlers

Route Handlers (formerly API Routes) are useful for creating your own API endpoints. You can use them to securely communicate with third-party APIs without exposing your API keys to the client.

**Example:** Create a Route Handler at `src/app/api/hello/route.ts`.

```typescript
import { NextResponse } from 'next/server';
 
export async function GET() {
  // You can fetch data from an external API here
  // and include any secret keys.
  const res = await fetch('https://api.example.com/...', {
    headers: {
      'Content-Type': 'application/json',
      'API-Key': process.env.DATA_API_KEY!,
    },
  });
  const data = await res.json();
 
  return NextResponse.json({ data });
}
```

## 3. Mutating Data with Server Actions

Server Actions are ideal for mutating data (e.g., POST, PUT, DELETE requests). They are functions that run on the server and can be called directly from your components.

**Example:** Create a Server Action to add a new post.

First, define the action in `src/lib/actions.ts`:

```typescript
'use server';
 
import { revalidatePath } from 'next/cache';
 
export async function createPost(formData: FormData) {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify({
      title: formData.get('title'),
      body: '...', // Add other fields as needed
      userId: 1,
    }),
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
  });
 
  if (!res.ok) {
    throw new Error('Failed to create post');
  }
 
  revalidatePath('/posts'); // Revalidate the posts page to show the new post
 
  return res.json();
}
```

Then, call the action from a form in a component:

```tsx
import { createPost } from '@/lib/actions';
 
export function NewPostForm() {
  return (
    <form action={createPost}>
      <input type="text" name="title" placeholder="Post title" required />
      <button type="submit">Create Post</button>
    </form>
  );
}
```

## 4. Client-Side Data Fetching

For data that is highly dynamic or specific to a user's interaction, you can fetch data on the client side. Libraries like SWR or React Query are recommended for client-side data fetching as they provide caching, revalidation, and more.

**Example:** Using SWR to fetch user-specific data.

First, install SWR:

```bash
npm install swr
```

Then, create a component that fetches data on the client:

```tsx
'use client';
 
import useSWR from 'swr';
 
const fetcher = (url: string) => fetch(url).then((res) => res.json());
 
export default function Profile() {
  const { data, error } = useSWR('/api/user', fetcher);
 
  if (error) return <div>Failed to load</div>;
  if (!data) return <div>Loading...</div>;
 
  return <div>Hello, {data.name}!</div>;
}
```

## 5. Best Practices

*   **Secure API Keys:** Always store API keys and other secrets in environment variables (`.env.local`) and only access them on the server (in Server Components, Route Handlers, or Server Actions).
*   **Error Handling:** Use `try/catch` blocks or check the `res.ok` property to handle errors from API requests gracefully.
*   **Organize Data Fetching Logic:** For better organization, you can create a dedicated file or folder in `src/lib` for your data fetching functions (e.g., `src/lib/api.ts`).
