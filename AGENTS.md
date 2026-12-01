# Web Development Skills Orchestration Rules

This workspace is configured with curated Agent Skills installed in `.agents/skills/`.
Follow progressive disclosure: only load and activate the skill(s) relevant to the current task. Do not activate unrelated skills unnecessarily.

## Skill Routing by Development Phase

### 1. UI/UX & Visual Design
- **Initial UI design & greenfield implementation** -> Use `frontend-design` to establish aesthetic direction, typography, color palette, and intentional layout before writing UI code.
- **UI refinement, visual polish, motion, & design systems** -> Use `impeccable` to refine hierarchy, spacing, UX copy, responsive behavior, micro-interactions, and visual craft.
- **UI/UX & accessibility compliance audits** -> Use `web-design-guidelines` to audit existing interfaces for accessibility, focus states, forms, and Web Interface Guidelines compliance.

### 2. Frontend Architecture & Performance
- **React performance & rendering optimization** -> Use `vercel-react-best-practices` when writing, reviewing, or refactoring React components, hooks, data fetching, or bundle structure.
- **Component composition & reusable APIs** -> Use `vercel-composition-patterns` when designing scalable component libraries, compound components, or refactoring prop-heavy UI components.

### 3. Backend, Database & Storage
- **PostgreSQL schema, queries, indexes & RLS** -> Use `supabase-postgres-best-practices` before creating or altering tables, migrations, indexes, or Row Level Security policies.
- **Supabase Auth, Storage, Realtime & Edge Functions** -> Use `supabase` for any Supabase SDK, SSR auth, storage, or platform troubleshooting work.
- **Prisma ORM setup & queries** -> Use `prisma-orm-setup` for configuring Prisma database connections and `prisma-client-api` for writing CRUD queries, filters, and transactions.

### 4. Testing, Debugging, Review & Security
- **Browser-based E2E testing & UI verification** -> Use `playwright-cli` to automate browser interactions and run end-to-end verification.
- **Bug investigation** -> Use `systematic-debugging` to isolate root causes before proposing fixes.
- **Code quality review** -> Use `requesting-code-review` before completing major features or merging changes.
- **Security audits & footgun detection** -> Use `differential-review` for security-focused diff/PR reviews and `sharp-edges` to detect insecure defaults, dangerous APIs, and configuration footguns.

## Guardrails
- Never modify application source code when performing read-only audits unless explicitly requested.
- Do not load database or backend skills during pure static frontend tasks, and do not load UI skills during backend-only tasks.
