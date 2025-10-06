# State Management in Your Next.js Project

This guide provides an in-depth look at state management in a Next.js application, covering different strategies from local state to global state management libraries.

## 1. Understanding State in Next.js

In a Next.js application, state can be categorized into several types:

*   **Local State:** State that is managed within a single component.
*   **Shared State:** State that needs to be shared between multiple components.
*   **URL State:** State that is stored in the URL, making it shareable and bookmarkable.
*   **Global State:** State that is accessible throughout the entire application.

Choosing the right strategy for managing state is crucial for building a maintainable and performant application.

## 2. Local State with `useState` and `useReducer`

For state that is confined to a single component, the built-in React hooks `useState` and `useReducer` are the best and simplest solution.

**When to use:** Managing simple component-level state like form inputs, toggles, or counters.

**Example:**

```tsx
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

## 3. Sharing State with React Context

When you need to share state between components without passing props down through many levels (prop drilling), React Context is a great solution.

**When to use:** Theming (like the dark mode toggle), user authentication status, or other semi-global state that doesn't change too frequently.

**Important:** Context providers are typically rendered within a Client Component. This means the context value is only available to Client Components that are children of the provider. Server Components cannot access context.

**Example:** Creating a simple theme context.

```tsx
// src/context/theme-context.tsx
"use client";

import { createContext, useContext, useState, useMemo } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
```

## 4. URL State

For state that should be reflected in the URL (e.g., search queries, filters, pagination), using the URL as the source of truth is a powerful pattern.

**When to use:** Any state that you want to be bookmarkable and shareable.

**Example:** Using search params to manage a search query.

```tsx
"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";

export function Search() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) {
      params.set("query", e.target.value);
    } else {
      params.delete("query");
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <input
      type="text"
      placeholder="Search..."
      onChange={handleSearch}
      defaultValue={searchParams.get("query")?.toString()}
    />
  );
}
```

## 5. Global State Management Libraries

For complex, global state that is accessed and updated by many components across your application, a dedicated state management library can be beneficial.

**When to use:** Shopping carts, complex user session data, or state that changes frequently and is used in many different places.

Popular libraries include **Zustand**, **Redux Toolkit**, and **Jotai**. **Zustand** is a great choice for its simplicity and minimal boilerplate.

**Example with Zustand:**

1.  **Install Zustand:** `npm install zustand`
2.  **Create a store:** `src/lib/store.ts`

    ```typescript
    import { create } from 'zustand';

    interface CartState {
      items: string[];
      addItem: (item: string) => void;
    }

    export const useCartStore = create<CartState>((set) => ({
      items: [],
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
    }));
    ```

3.  **Use the store in a component:**

    ```tsx
    "use client";

    import { useCartStore } from "@/lib/store";

    export function AddToCartButton({ item }: { item: string }) {
      const addItem = useCartStore((state) => state.addItem);

      return <button onClick={() => addItem(item)}>Add to Cart</button>;
    }
    ```

## 6. State Management and Server Components

Server Components are stateless. They cannot use hooks like `useState`, `useReducer`, or `useContext`. State that affects Server Components is managed through:

*   **Data Fetching:** Re-fetching data or revalidating the cache to get new state from your database or API.
*   **URL State:** As Server Components can read the URL, changes to search params can be used to render different states.
