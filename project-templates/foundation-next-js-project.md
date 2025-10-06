# Foundational Next.js Project Setup Guide

This guide provides the steps to create a new Next.js project using the App Router, TypeScript, Tailwind CSS, and shadcn/ui. It follows best practices for project structure and dependencies.

## 1. Initialize Next.js Project

Use `create-next-app` to initialize a new Next.js project with the following settings:

```bash
npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

This command creates a new Next.js project in the `my-app` directory with:

*   TypeScript
*   Tailwind CSS
*   ESLint
*   App Router
*   `src` directory
*   `@/*` import alias

## 2. Initialize shadcn/ui

Navigate into the project directory and initialize shadcn/ui:

```bash
cd my-app
npx shadcn-ui@latest init
```

When prompted, select the following options:

*   **Which style would you like to use?** `Default`
*   **Which color would you like to use as base color?** `Slate`
*   **Where is your global CSS file?** `src/app/globals.css`
*   **Do you want to use CSS variables for colors?** `Yes`
*   **Where is your tailwind.config.js located?** `tailwind.config.ts`
*   **Configure the import alias for components?** `@/components`
*   **Configure the import alias for utils?** `@/lib/utils`
*   **Are you using React Server Components?** `Yes`
*   **Write configuration to `components.json`?** `Yes`

## 3. Project Structure

While Next.js is unopinionated about project structure, the following is a recommended setup for a new project that promotes scalability and organization.

### Initial Structure

After initializing the project and `shadcn/ui`, your `src` directory will look like this:

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
└── lib/
    └── utils.ts
```

### Recommended Expanded Structure

As your project grows, you can expand the structure to include the following directories:

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── api/
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── (auth)/
├── components/
│   ├── ui/
│   ├── Button.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── hooks/
│   └── useAuth.ts
├── lib/
│   ├── fetcher.ts
│   └── utils.ts
├── styles/
│   ├── globals.css
│   └── variables.module.css
├── types/
│   └── index.d.ts
└── context/
    └── AuthContext.tsx
```

*   **`app/`**: Contains the application's routes, layouts, and pages.
    *   **`api/`**: For API routes.
    *   **`(auth)/`**: An example of a route group for authentication-related pages.
*   **`components/`**: For reusable UI components. shadcn/ui components will be in `components/ui`.
*   **`hooks/`**: For custom React hooks.
*   **`lib/`**: For utility functions, helper scripts, and libraries.
*   **`styles/`**: For global and module-specific stylesheets.
*   **`types/`**: For TypeScript type definitions.
*   **`context/`**: For React Context providers.

## 4. Create a "Hello World" Page

Replace the content of `src/app/page.tsx` with the following to verify the setup:

```tsx
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Hello, World!</h1>
      <Button className="mt-4">Click me</Button>
    </main>
  );
}
```

## 5. Run the Development Server

Start the development server to see the result:

```bash
npm run dev
```

Open your browser to `http://localhost:3000` to see the "Hello, World!" page with a button.
