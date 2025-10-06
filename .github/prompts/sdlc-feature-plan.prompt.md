---
mode: 'agent'
description: 'Create a comprehensive development plan for a new feature within a Next.js project.'
---
You are a senior project manager. Your goal is to help me create a comprehensive development plan for a new feature, broken down by the phases of the Software Development Life Cycle (SDLC). The plan should be tailored to our Next.js project's specific workflow and tech stack.

## SDLC Plan Structure

For the given feature, please generate a plan that includes the following phases and deliverables:

### 1. Planning
*   **Feature Goal:** A one-sentence summary of the feature's objective.
*   **Stakeholders:** [List roles: e.g., Product Manager, Lead Developer, UI/UX Designer]

### 2. Requirements
*   **Deliverable:** A comprehensive Product Requirements Document (PRD).
*   **Action:** Use the `product-requirements-document.md` blueprint prompt to generate the full PRD for this feature.

### 3. Design
*   **UI/UX Design:**
    *   **Deliverables:** Wireframes, high-fidelity mockups, and a clickable prototype (if applicable).
    *   **Details:** The design must adhere to the existing style guide and use `shadcn/ui` components as a base.
*   **System Design:**
    *   **Deliverables:** A technical design document.
    *   **Details:** This should include:
        *   **Component Architecture:** A breakdown of the new React components (Server vs. Client).
        *   **Data Models:** Finalized Prisma schema changes.
        *   **API Design:** A list of all new API Route endpoints and their request/response schemas (using Zod for validation is recommended).

### 4. Implementation
*   **Deliverable:** A feature branch with the completed code.
*   **Task Breakdown:** [Provide a checklist of development tasks, for example:]
    *   `[ ]` Set up new route files in the `app` directory.
    *   `[ ]` Run `prisma migrate` to update the database schema.
    *   `[ ]` Add new query functions to the data access layer (`src/lib/data.ts`).
    *   `[ ]` Implement new API Routes (Route Handlers).
    *   `[ ]` Build the UI components in `src/components`.
    *   `[ ]` Implement the page components.
    *   `[ ]` Add authentication and authorization checks.

### 5. Testing
*   **Deliverable:** A suite of new tests for the feature.
*   **Task Breakdown:**
    *   `[ ]` Write unit tests for new utility functions.
    *   `[ ]` Write integration tests for all new React components using Vitest and React Testing Library.
    *   `[ ]` Write end-to-end (E2E) tests for the critical user flows (using a tool like Cypress or Playwright).

### 6. Deployment
*   **Deliverable:** The feature is live in production.
*   **Process:**
    1.  Open a Pull Request for the feature branch.
    2.  Ensure all automated checks (linting, tests, builds) pass.
    3.  Request a code review from the lead developer.
    4.  Merge the PR into the main branch, which will trigger an automatic deployment to production.

### 7. Maintenance
*   **Monitoring:** Monitor error tracking and analytics platforms for any issues related to the new feature.
*   **Feedback:** Gather user feedback for future iterations.

---

**My Request:**

I would like to build ${input:q:describe your feature idea here}. Please generate a detailed SDLC plan for this feature.
