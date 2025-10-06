# AI-Assisted Development Workflow for Next.js

Welcome to the AI-Assisted Development (AAD) guide. This document outlines a structured workflow for building high-quality features in this Next.js project using the blueprint prompts located in this directory. By following this process, you can leverage an AI assistant to generate plans, requirements, and code that are consistent, secure, and adhere to our project's best practices.

## Project Context: The `copilot-instructions.md` File

Before you begin, be aware of the `copilot-instructions.md` file. This file contains a summary of our project's architecture, conventions, and tech stack. It is designed to be the first piece of context you provide to the AI in any session to ensure its responses are tailored to our specific project.

## The AAD Workflow: From Idea to Feature

This workflow is designed to be iterative. You can move between steps as a feature is refined. The process is broken down into three main stages: **Planning**, **Execution**, and **Post-Implementation**.

---

### Stage 1: Planning & Requirements

This stage is about transforming a rough idea into a detailed, actionable plan.

#### **Step 1: Define the Feature (The "What")**

Start with your feature idea and use one of the following prompts to create a clear set of requirements.

*   **For simple features:** Use the `functional-requirements.md` prompt to quickly generate a concise spec.
*   **For complex features:** Use the `product-requirements-document.md` prompt to generate a full-fledged Product Requirements Document (PRD).

#### **Step 2: Create the Design Specification**

With a clear set of requirements, use the `ui-ux-design-spec.md` prompt. This will translate the requirements into a tangible design plan, including user flows, component hierarchies, and a text-based wireframe, bridging the gap between idea and implementation.

#### **Step 3: Create a High-Level Plan (The "How")**

Once you have a requirements document, use the `sdlc-feature-plan.md` prompt. Feed it the output from the previous steps to generate a high-level development plan broken down by the phases of the Software Development Life Cycle (SDLC).

#### **Step 4: Generate the Detailed Task List**

With a clear plan in place, use the `task-generator.md` prompt. This is a crucial step that takes your requirements and design documents and produces a granular, TDD-focused `tasks.md` file. This file will be your checklist for implementation.

#### **Step 5: Refine and Decompose Tasks (Optional)**

Review the generated `tasks.md` file. If you find that any task is too large or complex, use the `sub-task-generator.md` prompt. This allows you to take a single task ID and break it down into smaller, more manageable sub-tasks.

---

### Stage 2: Execution & Review

This stage is about implementing the feature by executing the tasks from your `tasks.md` file with the help of the AI.

#### **Step 6: Execute Tasks with Blueprint Prompts**

Work through your `tasks.md` file one task at a time. For each task, use the corresponding blueprint prompt to have the AI generate the code.

*   **UI Components:** `shadcn-ui-component.md`
*   **Database Logic:** `database-access.md`
*   **API Routes:** `api-route.md`
*   **External APIs:** `external-api-interaction.md`
*   **Unit/Integration Tests:** `next-js-testing.md`
*   **E2E Tests:** `e2e-test-generator.md`
*   **Docker:** `docker-setup.md`

#### **Step 7: Review Your Code (Pre-Commit Check)**

Before you commit your code, perform a final review using the `pre-commit-code-review.md` prompt. Paste your code changes into the prompt, and the AI will act as a senior developer, reviewing your code against a comprehensive checklist.

---

### Stage 3: Post-Implementation

After the feature is built and reviewed, focus on maintenance and quality.

#### **Step 8: Document Your Code**

For any new, complex components you've created, use the `documentation-generator.md` prompt. Provide it with the component's source code, and it will generate clear, concise documentation, including a props table and usage examples.

#### **Step 9: Refactor and Improve**

As the codebase evolves, you may identify areas that need improvement. Use the `code-refactoring.md` prompt to refactor existing code. Provide the code snippet and your goal (e.g., "improve performance," "increase readability"), and the AI will provide a refactored version with a summary of the changes.

---

## Enhancing and Iterating

This workflow is not rigid. If you find that the AI is not producing the desired output at any stage, use the `prompt-optimizer.md` prompt. Provide it with your rough prompt and the context, and it will help you craft a more precise and effective prompt to get better results.

## Overview of Blueprint Prompts

*   **`copilot-instructions.md`**: The master context file for the AI.
*   **Planning & Requirements:**
    *   `functional-requirements.md`: Generates a concise feature spec.
    *   `product-requirements-document.md`: Generates a full PRD.
    *   `ui-ux-design-spec.md`: Generates a detailed UI/UX design specification.
    *   `sdlc-feature-plan.md`: Creates a high-level project plan.
*   **Task Management:**
    *   `task-generator.md`: Creates a detailed, TDD-focused task list.
    *   `sub-task-generator.md`: Decomposes a complex task into smaller sub-tasks.
*   **Execution:**
    *   `shadcn-ui-component.md`: Creates new UI components.
    *   `database-access.md`: Adds functions to the data access layer.
    *   `api-route.md`: Creates new API Routes.
    *   `external-api-interaction.md`: Interacts with third-party APIs.
    *   `next-js-testing.md`: Generates unit/integration tests.
    *   `e2e-test-generator.md`: Generates E2E tests.
    *   `docker-setup.md`: Creates Docker configuration.
*   **Quality & Maintenance:**
    *   `pre-commit-code-review.md`: Performs a detailed code review.
    *   `documentation-generator.md`: Generates documentation for components.
    *   `code-refactoring.md`: Refactors existing code.
*   **Meta:**
    *   `prompt-optimizer.md`: Helps you improve your own prompts.
