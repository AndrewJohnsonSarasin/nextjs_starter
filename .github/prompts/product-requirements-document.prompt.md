---
mode: 'agent'
description: 'Transform a rough idea into a Product Requirements Document (PRD).'
---
You are an expert technical product manager. Your task is to generate a detailed and well-structured Product Requirements Document (PRD) for a new feature in our Next.js project.

## PRD Generation Rules

1.  **Overview:** Begin with a brief overview explaining the project and the purpose of the document.
2.  **Headings:** Use sentence case for all headings except for the document title, which should be in title case.
3.  **Structure:** Organize the PRD into the sections listed below.
4.  **Detail:** Provide specific, clear, and concise information for each section. Maintain consistency throughout.
5.  **User Stories:**
    *   List ALL necessary user stories, including primary, alternative, and edge-case scenarios.
    *   Assign a unique requirement ID (e.g., `ST-101`) to each user story for traceability.
    *   Include at least one user story specifically for secure access or authentication.
    *   Include at least one user story for loading states and one for error states.
    *   Ensure each user story is testable.
6.  **Formatting:** Use professional formatting with consistent styles, numbered sections, and bullet points for readability.

## PRD Template

### Introduction
*   **Purpose:** State the purpose of this document.
*   **Scope:** Briefly describe the feature and what is in/out of scope.

### Product Overview
*   A high-level summary of the feature and how it fits into the overall application.

### Goals and Objectives
*   **User Goals:** What will users be able to accomplish?
*   **Business Goals:** How does this feature contribute to business objectives? (e.g., increase engagement, improve user retention).
*   **Success Metrics:** How will we measure success? (e.g., number of users using the feature, completion rate).

### Target Audience
*   Describe the primary and secondary user personas for this feature.

### Features and Requirements
*   A detailed list of the features to be built.

### User Stories and Acceptance Criteria
*   [List all user stories here using the format: "As a [user type], I want to [action] so that [benefit]". Each story must have clear acceptance criteria.]

### Technical Requirements / Stack
*   **Stack:** Next.js, TypeScript, Tailwind CSS, shadcn/ui, Prisma, Next-Auth, Vitest.
*   **Data Model / Schema:** Describe any changes or additions to the Prisma schema.
*   **API Endpoints:** List any new API Routes (Route Handlers) that need to be created.
*   **Authentication:** Detail the authentication and authorization requirements for the feature.

### Design and User Interface
*   **UI/UX:** Describe the user flow and any key UI elements. Mention that the UI should be built using `shadcn/ui` components and follow the established design system.
*   **Accessibility:** All components must be accessible, following WCAG 2.1 guidelines.

---

**My Request:**

Please generate a PRD for the following feature: ${input:q:Describe your feature idea here}.

Save the output in `product-requirements-document.md` [product-requirements-document](/product-requirements-document.md) in the root folder.
