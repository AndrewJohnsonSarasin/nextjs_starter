---
applyTo: "src/**/*.{ts,tsx,md,mdx}"
description: "Unified Next.js (App Router only) project rules: TypeScript-only, App Router structure, kebab-case directories, PascalCase types/interfaces, centralised tests in src/__tests__, Vitest + RTL + Playwright, Server Actions for mutations, British English, kebab-case static assets, required src/ root."
---
# Next.js Project Rules (Unified, 2025)

This is the single authoritative ruleset (merges prior instruction files). Delete the superseded instruction files after adoption.

### Quick Reference (TL;DR)
TypeScript only | App Router only | Server Components by default | Server Actions for mutations | Central tests in `src/__tests__` | Vitest + RTL + Playwright | kebab-case directories & assets | PascalCase types/interfaces | British English | Prisma data layer isolation.

## 1. Scope & Technology Baseline
- **Framework:** Next.js (latest) **App Router only**. Absolutely no legacy `pages/` directory, no `_app.tsx`, `_document.tsx`, or `getServerSideProps` usages.
- **Language:** **TypeScript exclusively**. Never create `.js` or `.jsx` source files; use `.ts`, `.tsx`, `.mdx` only.
- **Source Root:** All implementation code lives beneath `src/` (mandatory). No stray top-level app code.
- **Styling:** Tailwind CSS + (optionally) component-level CSS Modules when necessary. Prefer utility-first with semantic, accessible HTML. Dark mode classes via `dark:` prefix.
- **UI Library:** Compose UI with `shadcn/ui` primitives; extend via local components in `src/components`.
- **State & Data:** Prefer Server Components; use Client Components only for interactivity, browser APIs, or local state.
- **Database / ORM:** Prisma (queries isolated in data access layer e.g. `src/lib/data.ts`). No direct Prisma calls inside React components outside that layer.
- **Authentication:** `next-auth` (or a documented alternative) implemented via App Router patterns.
- **Mutations:** **Server Actions are the primary mutation mechanism**. Supplement with Route Handlers (`app/api/.../route.ts`) when an HTTP interface is required (e.g. external consumers, webhooks) or for non-form programmatic access.

## 2. Directory & File Structure (Authoritative)
```
src/
  app/                    # App Router entry (route segments)
    (groups)/             # Route groups (optional)
    api/                  # Route Handlers (HTTP endpoints) when needed
    global-error.tsx      # Global error boundary (optional)
    layout.tsx            # Root layout
    page.tsx              # Root landing page (if applicable)
  components/             # Reusable + domain-specific UI components
    ui/                   # shadcn/ui base exports (generated)
  lib/                    # Framework-agnostic logic (utilities, prisma wrapper, validation)
    data.ts               # Central data access (Prisma queries)
    utils.ts              # General utilities
  hooks/                  # Reusable custom React hooks
  contexts/               # React context providers
  styles/                 # Global styles, Tailwind config entry points (if required)
  types/                  # Shared TypeScript types/interfaces (avoid barrel explosion)
  __tests__/              # Centralised test root (unit/integration) mirroring src domains
  __mocks__/              # Test mocks (if required)
  prisma/                 # Prisma schema & migrations (if colocated; else top-level)
public/
  images/                 # Static images (kebab-case names)
  fonts/                  # Font files
  icons/                  # SVG/icon assets
```

### 2.1 Co‑location Policy (Hybrid Approach)
- Components, route-specific helpers, and styles **may** be co-located inside their route segment folder if used solely there.
- Shared or reused elements belong in `src/components`, `src/lib`, or `src/hooks`.
- Tests remain central in `src/__tests__`; mirror directory names to clarify coverage. (Rationale: Consistent discoverability + simpler tooling/globbing.)

## 3. Naming Conventions
| Item | Rule | Examples |
|------|------|----------|
| Directories | `kebab-case` | `user-profile`, `dashboard-admin` |
| Route Segments | `kebab-case` | `account-settings`, `user-orders` |
| Files (Components) | `PascalCase` | `UserCard.tsx`, `DashboardHeader.tsx` |
| Files (Utilities / hooks) | `camelCase` | `formatDate.ts`, `useUser.ts` |
| Types & Interfaces | `PascalCase` (no `I` prefix) | `User`, `UserProfileProps` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_RETRY_ATTEMPTS` |
| Environment Vars | `UPPER_SNAKE_CASE` prefixed if public | `NEXT_PUBLIC_API_URL` |
| Assets | `kebab-case` (prefer) | `hero-banner.png`, `user-avatar.svg` |
| Test Files | Mirror subject + `.test.ts(x)` | `user-card.test.tsx`, `format-date.test.ts` |

Additional guidelines:
- Keep file names aligned to their default export.
- Avoid deep nesting (>4 levels) – refactor to feature folders or flatten.

## 4. Components & Rendering Model
- Default to **Server Components** for data fetching, heavy logic, and static/streamed UI.
- Mark **Client Components** with `'use client'` only when needed (stateful UI, event handlers, browser APIs, context providers needing hooks).
- Do **not** use `next/dynamic` with `{ ssr: false }` inside Server Components; instead create a dedicated Client Component and import directly.
- Shared layout primitives (navigation, footers) may expose small Client islands (e.g. theme toggle, auth menu) within predominantly Server-driven trees.
- Avoid prop-drilling via context only when truly shared state is required.

## 5. Data Access & Validation
- All database access centralised in `src/lib/data.ts` (or split into domain modules under `src/lib/data/` if scale demands).
- Use **Prisma** client singleton pattern to avoid hot-reload duplication.
- Runtime validation: Prefer **Zod** for external inputs (form submissions, API route bodies, server actions' formData).
- Sanitize & validate every external boundary (Route Handlers, Server Actions, webhooks, auth callbacks).
- Caching & Revalidation: Use Next.js caching headers / options (`revalidate`, `fetch` cache directives) and incremental revalidation patterns documented in App Router.

## 6. Mutations Strategy
Order of preference:
1. **Server Actions** (form submissions, direct component-triggered mutations when user initiated and internal).
2. **Route Handlers** (public API surface, multi-client consumption, webhook endpoints, non-form programmatic access).
3. Client fetch POST only when progressive enhancement requires client-only mutation; still delegate to 1 or 2 server-side.
- Implement optimistic updates only in Client Components with proper rollback.

## 7. Testing Strategy
| Layer | Tool | Notes |
|-------|------|-------|
| Unit & Component | **Vitest** + **React Testing Library** | Fast feedback; jsdom environment |
| Integration (API / Server Actions) | Vitest (Node env) | Mock Prisma or use test db (shadow) |
| End-to-End | **Playwright** | Runs against built app or dev server |
| Accessibility (Basic) | axe (addon in tests) | Optional but encouraged |

Conventions:
- Tests live in `src/__tests__/` with mirrored folder names: `__tests__/components/UserCard.test.tsx` etc.
- Use Arrange–Act–Assert pattern. Keep tests small & deterministic.
- Tag slow / integration tests (e.g. suffix `.int.test.ts`).
- Provide factory utilities for complex fixtures in `src/__tests__/factories/`.

## 8. Performance & Caching
- Use streaming for large Server Component payloads when beneficial.
- Leverage `next/image` and `next/font` for asset optimisation.
- Avoid oversharing Client Components (reduces bundle size).
- Consider route segment `loading.tsx` + `error.tsx` for UX continuity.

## 9. Styling & Theming
- Tailwind as primary; group utility classes logically (foundation → layout → spacing → visuals → state) for readability.
- Extract repeated class groups into helpers (e.g. `cn()` utility, or component-level variants).
- Use semantic HTML first; add ARIA attributes as needed.

## 10. Security & Compliance
- Never expose secrets client-side. Access sensitive env vars only in Server Components, Route Handlers, or Server Actions.
- Validate all untrusted input (see §5).
- Enforce HTTPS, secure cookies, and proper session handling via `next-auth` configuration.
- Implement rate limiting for public mutation endpoints (Route Handlers) if exposed externally.
- Escape or sanitise user-generated HTML (if any) before rendering.

## 11. Error Handling & Observability
- Provide `error.tsx` per significant route segment for graceful degradation.
- Use `not-found.tsx` for 404 states.
- Log server errors with structured logging (choose a logger: pino/winston) inside `src/lib/logging.ts` (defer until needed).
- Surface user-friendly messages; avoid leaking stack traces to clients.

## 12. Accessibility
- Keyboard navigability mandatory; test interactive components with tab order.
- Provide alt text for all media assets.
- Use labels for form fields; group related inputs with fieldsets when appropriate.

## 13. Internationalisation (Future Ready)
- If i18n added later, keep copy separate from logic (e.g. `src/locales/`).
- Default English variant: British English spelling (code comments, user-facing copy, docs). Introduce a spell-check pipeline (e.g. cspell) to enforce.

## 14. Tooling & Quality Gates
- **Linting:** ESLint (Next.js core web vitals + TypeScript). Config: `.eslintrc.cjs` enforces TS-only and accessibility.
- **Formatting:** Prettier (CI + pre-commit).
- **Type Safety:** No `any` except in isolated, justified adapter boundaries (must be commented).
- **Spelling:** cspell (`cspell.json`) enforcing British English plus project terms.
- **Tests:** `vitest.config.ts` (unit/component/integration) + `vitest.setup.ts` (globals). Coverage thresholds: 90% lines/functions/statements, 85% branches.
- **E2E:** `playwright.config.ts` with multi-browser matrix and dev server reuse.
- **Commits:** Conventional Commits style recommended (`feat:`, `fix:`, `docs:`...).
- **Pre-commit Hooks:** Lint, type check, run affected Vitest specs, spell-check staged text/MD/TS.
- **CI Gates:** install → type-check → lint → spell-check → unit tests + coverage → build → Playwright (smoke subset) → deploy.

## 15. Deployment & Runtime
- Use multi-stage Docker build for production (install deps → build → run minimal runtime image).
- Set `NODE_ENV=production` and ensure `next build` completes with zero type errors.
- Prefer edge deployment only when latency-critical; default to Node runtime for richer APIs.

## 16. Documentation Standards
- Keep this file updated upon process/tooling changes (single source of truth).
- Add minimal README sections for: architecture overview, testing commands, deployment steps.
- Architectural decisions: capture notable choices in ADR-style markdown under `docs/adr/` (optional but encouraged).

## 17. Tooling Scaffolds (Current State)
The following baseline config files are expected:
```
.eslintrc.cjs           # Lint rules (TS-only, a11y, testing, import hygiene)
vitest.config.ts        # Unit/component/integration test runner config
vitest.setup.ts         # Testing globals & hooks
playwright.config.ts    # Cross-browser E2E config
cspell.json             # British English spell checking & domain lexicon
```
Optional additions (future): `commitlint.config.cjs`, `prettier.config.cjs`, `.husky/` hooks, `docs/adr/`.

## 18. Migration Checklist (One-Off)
1. Delete legacy instruction files.
2. Remove any `.js/.jsx` or `pages/` traces.
3. Align tests under `src/__tests__/`.
4. Ensure Prisma client singleton implemented.
5. Convert eligible HTTP mutations to Server Actions.
6. Standardise asset naming (kebab-case).
7. Eliminate `next/dynamic` `{ ssr:false }` in server contexts.
8. Add spell-check to CI pipeline.

## 19. Revision & Governance
- Proposed changes require: (a) rationale, (b) impact analysis, (c) migration notes.
- Version this document via git history; optionally maintain a CHANGELOG section below.

---
### CHANGELOG
- 2025-09-24: Initial unified version created; tooling scaffolds & quick reference uplifted.
