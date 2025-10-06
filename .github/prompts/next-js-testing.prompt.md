---
mode: 'agent'
description: 'Generate unit and integration tests for Next.js components.'
---
Your goal is to help me write unit and integration tests for my Next.js components. The tests should be clear, concise, and follow best practices.

## File Placement

*   All new test files should be placed in the `src/__tests__` directory.
*   The folder structure within `src/__tests__` should mirror the `src` directory (e.g., a test for `src/components/Button.tsx` should be at `src/__tests__/components/Button.test.tsx`).

## Testing Frameworks

*   Use **Vitest** for the test runner and assertion library (`describe`, `it`, `expect`).
*   Use **React Testing Library** for rendering and interacting with components (`render`, `screen`, `fireEvent`).

## Test Structure

*   Follow the **Arrange-Act-Assert** pattern for structuring your tests:
    *   **Arrange:** Set up the necessary props, state, and mock data.
    *   **Act:** Render the component and perform any user interactions (e.g., clicks).
    *   **Assert:** Use `expect` to check for the expected outcome.
*   Use descriptive names for your `describe` and `it` blocks.

## Best Practices

*   **Test Behavior, Not Implementation:** Focus on testing what the user sees and interacts with, not the internal implementation details of the component.
*   **Use Accessible Queries:** Prefer queries from React Testing Library that are accessible to screen readers, such as `getByRole`, `getByLabelText`, etc.
*   **Mock Dependencies:** Mock any external dependencies, such as API calls or hooks, to isolate the component being tested.

---

**My Request:**

${input:q:I have created a new component at `src/components/my-new-component.tsx`. Please create a new test file for this component in the `src/__tests__/components` directory. The test should follow the Arrange-Act-Assert pattern and use Vitest and React Testing Library to verify that the component renders correctly.}
