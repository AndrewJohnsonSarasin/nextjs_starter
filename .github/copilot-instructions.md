# Code Structure and Style

- Use TypeScript for all code and prefer interfaces over types for better extensibility.
- Follow functional programming patterns and avoid using classes. Write concise, declarative TSX.
- Use named exports for components and organize files into logical directories with kebab-case naming (e.g., components/auth-wizard.tsx).
- Modularize code to avoid duplication and use descriptive variable names like isLoading or hasError.

## UI and Styling

- Leverage Tailwind CSS for responsive, mobile-first designs.
- Use React Aria Components and  UI for accessible and reusable UI components.
- Optimize images by using WebP format, lazy loading, and specifying image dimensions.

## Performance Optimization

- Minimize the use of use client, useEffect, and setState. Prefer React Server Components (RSC) for rendering.
- Wrap client components in Suspense with fallback UI for better user experience.
- Dynamically load non-critical components to reduce initial load times.

## Security and Error Handling

- Validate user inputs and handle errors gracefully using guard clauses and early returns.
- Use custom error types for consistent error management.
- Follow secure coding practices to prevent vulnerabilities.

## Testing and Documentation

- Add JSDoc comments for functions and components to improve IDE support and maintainability.
- Document complex logic with clear and concise comments.

## Data Fetching and State Management

- Use Next.js SSR and server components for data fetching. Avoid using use client for this purpose.
- Manage URL search parameters with nuqs for better state handling.

## Development Workflow

- Break down tasks into smaller, manageable parts and evaluate multiple solutions before implementation.
- Plan the architecture and flow of the application before coding.
- Continuously review and optimize the code for performance and edge cases.