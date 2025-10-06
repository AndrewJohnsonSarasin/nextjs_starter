# Integrating Unit and Integration Testing in Your Next.js Project

This guide builds upon the `foundation-next-js-project.md` and explains how to set up and write unit and integration tests for your Next.js application. We will use **Vitest** as our test runner and **React Testing Library** for testing React components.

## 1. Installation

First, install the necessary development dependencies:

```bash
npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom
```

*   `vitest`: A fast and modern test runner.
*   `@vitejs/plugin-react`: A plugin to enable React support in Vitest.
*   `@testing-library/react`: A library for testing React components.
*   `@testing-library/jest-dom`: Provides custom Jest matchers for the DOM.
*   `jsdom`: A pure-JavaScript implementation of many web standards, used to simulate a browser environment in Node.js.

## 2. Configuration

### a. Vitest Configuration

Create a `vitest.config.ts` file in the root of your project:

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
 
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
  },
});
```

### b. Test Setup File

Create a `vitest.setup.ts` file in the root of your project to import the Jest DOM matchers:

```typescript
import '@testing-library/jest-dom';
```

### c. TypeScript Configuration

Update your `tsconfig.json` to include the Vitest types:

```json
{
  "compilerOptions": {
    // ...
    "types": ["vitest/globals"]
  }
}
```

### d. Package.json Scripts

Add the following scripts to your `package.json`:

```json
{
  "scripts": {
    // ...
    "test": "vitest",
    "test:ui": "vitest --ui",
    "coverage": "vitest run --coverage"
  }
}
```

## 3. Folder Structure

For organizing your tests, we recommend creating a `__tests__` directory at the root of your `src` folder. This keeps your tests separate from your application code but still within the `src` directory.

```
src/
├── __tests__/
│   ├── components/
│   │   └── Button.test.tsx
│   └── lib/
│       └── utils.test.ts
├── app/
├── components/
├── lib/
// ...
```

## 4. Writing Tests

We will follow the **Arrange-Act-Assert** pattern for writing tests:

*   **Arrange:** Set up the test data, conditions, and environment.
*   **Act:** Execute the function or render the component you want to test.
*   **Assert:** Check that the result is what you expect.

### a. Unit Test Example

Here is an example of a unit test for a utility function in `src/__tests__/lib/utils.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils'; // Assuming you have a cn function

describe('cn', () => {
  it('should merge class names', () => {
    // Arrange
    const class1 = 'class1';
    const class2 = 'class2';

    // Act
    const result = cn(class1, class2);

    // Assert
    expect(result).toBe('class1 class2');
  });
});
```

### b. Integration Test Example (Component Test)

Here is an example of an integration test for a React component in `src/__tests__/components/Button.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('should render correctly', () => {
    // Arrange
    render(<Button>Click me</Button>);

    // Act
    const button = screen.getByRole('button', { name: /click me/i });

    // Assert
    expect(button).toBeInTheDocument();
  });
});
```

## 5. Testing Server Components

Unit testing `async` Server Components can be challenging. For these components, it is often more effective to use End-to-End (E2E) testing tools like Cypress or Playwright to test their behavior in a real browser environment.

However, you can still unit test the synchronous parts of Server Components or any helper functions they use.

## 6. Running Tests

To run your tests, use the scripts you added to `package.json`:

*   `npm test`: Run all tests in the terminal.
*   `npm run test:ui`: Run tests in a UI mode, which is great for development.
*   `npm run coverage`: Run all tests and generate a coverage report.
