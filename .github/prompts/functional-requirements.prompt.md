---
mode: 'agent'
description: 'Generate a concise set of functional requirements for a new feature or application within a Next.js project.'
---
Your goal is to help me generate a concise set of functional requirements for a new feature or application within our Next.js project. Based on my input, you will produce a structured document outlining the core requirements.

## Requirements Structure

Please fill out the following sections based on my request:

*   **Feature/App Name:** A clear, concise name.

*   **Objective:** A one-sentence summary of what this feature/app aims to achieve.

*   **Tech Stack:**
    *   **Framework:** Next.js 14+ with App Router
    *   **Language:** TypeScript
    *   **Styling:** Tailwind CSS
    *   **UI:** shadcn/ui
    *   **Database:** Prisma with [Postgres/SQL Server/SQLite]
    *   **Authentication:** Next-Auth
    *   **Testing:** Vitest, React Testing Library
    *   **Other Libraries:** [Specify any other new libraries required]

*   **Core Features (User-Facing):**
    *   [List the primary features the user will interact with, e.g., "User can create a new post", "User can view a list of products"]

*   **Component Breakdown:**
    *   [List the new major components to be created, specifying if they are a **Server Component** or a **Client Component**, e.g., `PostForm` (Client), `PostsList` (Server)]

*   **Routing:**
    *   [List the new routes to be created, e.g., `/dashboard/posts`, `/posts/[id]`]

*   **Data Models (Database):**
    *   [Describe any new database models or changes to existing models for the Prisma schema, e.g., "A new `Comment` model with a relation to `Post` and `User`"]

*   **API Integrations:**
    *   [List any external APIs that will be integrated, including endpoints and authentication methods.]

*   **Security & Authentication:**
    *   [Describe which routes or features need to be protected and what user roles are required, e.g., "The `/dashboard` routes are only accessible to authenticated admins"]

*   **Out of Scope:**
    *   [List any features that are explicitly not being built at this time to clarify the scope.]

---

**My Request:**

I would like to build ${input:q:describe your feature or application idea here}. Please generate the functional requirements document based on this idea.
