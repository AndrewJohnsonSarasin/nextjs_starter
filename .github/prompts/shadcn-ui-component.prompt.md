---
mode: 'agent'
description: 'Generate new React components using shadcn/ui primitives.'
---
Your goal is to help me create new React components that are built by composing base components from `shadcn/ui`. The new components should be well-structured, reusable, and follow the project's conventions.

## File Placement

*   New, domain-specific components should be created in the `src/components` directory.
*   Do not create new components directly in `src/components/ui`. This directory is managed by the `shadcn/ui` CLI.

## Component Structure

*   **Composition:** Build new components by composing the primitive components available in `src/components/ui` (e.g., `Button`, `Card`, `Input`).
*   **Props:** Define clear and well-typed props for your component using a TypeScript `interface`.
*   **Styling:** Use the `cn` utility function from `src/lib/utils.ts` to conditionally apply Tailwind CSS classes.
*   **Client vs. Server:** If your component requires interactivity (e.g., uses `useState`, `useEffect`, or event handlers), it must be a Client Component. Add the `"use client"` directive at the top of the file.

## Best Practices

*   **Reusable and Generic:** Aim to create components that are reusable and not tied to a specific context, unless they are designed for a very specific purpose.
*   **Single Responsibility:** Each component should have a single responsibility.
*   **Clear Naming:** Use clear and descriptive names for your components and props.
*   **Accessibility:** Ensure interactive components are fully accessible. Use semantic HTML and provide proper ARIA attributes. For modals or dialogs, manage focus, disable background scrolling, and allow closing with the Escape key.
*   **Performance:** For functions passed as props, wrap them in `useCallback` to prevent unnecessary re-renders of child components. Provide loading indicators for any asynchronous actions the component performs.

---

**My Request:**

${input:q:Please create a new component called `OrderSummary` in the `src/components` directory. This component should use the `Card`, `CardHeader`, `CardTitle`, `CardContent`, and `Table` components from `shadcn/ui` to display a summary of an order. The component should accept an `order` object as a prop.}