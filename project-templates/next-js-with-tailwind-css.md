# Mastering Tailwind CSS in Your Next.js Project

This guide builds upon the `foundation-next-js-project.md` and provides a deeper dive into using Tailwind CSS effectively. It covers customization, best practices, and advanced techniques.

## 1. Core Concepts Recap

Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs directly in your markup. The foundational setup has already configured Tailwind CSS for you.

*   **Utility-First:** Instead of writing custom CSS, you apply pre-existing classes to your HTML elements (e.g., `flex`, `pt-4`, `text-center`).
*   **Responsive Design:** Use prefixes like `sm:`, `md:`, `lg:`, and `xl:` to apply styles at different screen sizes (e.g., `md:text-lg`).
*   **States:** Use prefixes like `hover:`, `focus:`, and `active:` to style elements in different states (e.g., `hover:bg-blue-700`).

## 2. Customizing Tailwind CSS

You can customize almost everything in Tailwind by modifying the `tailwind.config.ts` file.

### a. Adding Custom Fonts

The recommended way to add custom fonts in a Next.js project is with `next/font`. First, import your font in `src/app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

Then, add the font to your `tailwind.config.ts`:

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  // ...
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  // ...
};
export default config;
```

### b. Extending the Theme

You can extend the default theme to add your own colors, spacing, or other values.

```typescript
// tailwind.config.ts

// ...
  theme: {
    extend: {
      colors: {
        primary: '#FF6347',
        secondary: '#4682B4',
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
// ...
```

### c. Implementing Dark Mode

The recommended way to implement a light and dark theme is to use the `class` strategy with the `next-themes` library.

**1. Configure Tailwind CSS**

Update your `tailwind.config.ts` to enable class-based dark mode:

```typescript
// tailwind.config.ts

import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  // ...
};
export default config;
```

**2. Install `next-themes`**

```bash
npm install next-themes
```

**3. Create a Theme Provider**

Create a new file `src/components/theme-provider.tsx`:

```tsx
"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes/dist/types";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

**4. Use the Theme Provider**

Wrap your root layout in `src/app/layout.tsx` with the `ThemeProvider`:

```tsx
import { ThemeProvider } from "@/components/theme-provider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**5. Create a Theme Toggle**

Create a component to toggle the theme, for example, `src/components/theme-toggle.tsx`:

```tsx
"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

// You will need to create these icons or use a library like lucide-react
function SunIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
```

**6. Styling with Dark Mode**

Now you can use the `dark:` prefix in your components to apply styles for dark mode.

```tsx
<div className="bg-white dark:bg-black text-black dark:text-white">
  This component has different background and text colors for light and dark modes.
</div>
```

## 3. Usage in a Page

Here is an example of how to use Tailwind CSS classes in a component:

```tsx
export function MyComponent() {
  const isDisabled = true;

  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
      <div>
        <div className="text-xl font-medium text-black">My Component</div>
        <p className="text-gray-500">This is a simple component styled with Tailwind CSS.</p>
        <button
          className={`mt-4 px-4 py-2 rounded-md text-white ${
            isDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-700'
          }`}
          disabled={isDisabled}
        >
          Click me
        </button>
      </div>
    </div>
  );
}
```

## 4. Tips and Tricks

*   **`@apply` Directive:** For reusable sets of utilities, you can use the `@apply` directive in your CSS files to create custom classes. This is great for extracting component classes.

    ```css
    /* src/app/globals.css */
    .btn-primary {
      @apply py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75;
    }
    ```

*   **Editor Setup:** Install the official **Tailwind CSS IntelliSense** extension for VS Code. It provides autocompletion, linting, and class definition previews.

*   **Organizing Classes:** For long lists of classes, especially with conditional logic, use a utility library like `clsx` or `tailwind-merge`. `shadcn/ui` already uses `tailwind-merge` in its `cn` utility function (`src/lib/utils.ts`).

## 5. Deployment Process

When you run `npm run build`, Next.js and Tailwind CSS work together to automatically purge all unused CSS classes from your final CSS bundle. This means you ship the smallest possible CSS file to production, and you don't need to do any special configuration for this.

## 6. Warnings

*   **Don't Construct Class Names Dynamically:** Tailwind scans your source code for full class names. You cannot construct class names dynamically like this:

    ```tsx
    // This will not work
    <div className={`text-${color}-500`}>...</div>
    ```

    Instead, map your props to the full class names:

    ```tsx
    const colorClasses = {
      red: 'text-red-500',
      blue: 'text-blue-500',
    };

    <div className={colorClasses[color]}>...</div>
    ```

*   **Avoid Overly Long Class Lists in JSX:** For very complex components, long lists of utility classes in your JSX can become hard to read. In these cases, consider extracting the classes into a custom class using `@apply` or by creating a new component with the styles encapsulated.
