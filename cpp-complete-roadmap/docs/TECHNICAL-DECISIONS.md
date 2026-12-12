# Technical Decisions, Risks & Open Questions

---

## 1. Architecture Decision Records (ADRs)

### ADR-01: Authoritative Source & Runtime Sync
- **Decision:** Keep `phases/*.md`, `specializations/*.md`, and `CPP-Resources.md` as the human-authored source of truth; generate `packages/curriculum/data/v1.1.0.json` and seed PostgreSQL via `scripts/import-curriculum`.
- **Rationale:** Prevents silent drift between the audited v1.1.0 Markdown curriculum and the web application.

### ADR-02: Authentication — Better Auth over Auth.js
- **Decision:** Use **Better Auth** with Express + Prisma adapter.
- **Rationale:** Auth.js v5 is primarily Next.js-coupled, whereas Better Auth has first-class TypeScript support for standalone Express + Prisma + PostgreSQL, built-in email/password, session management, CSRF protection, and password reset flows.

### ADR-03: Graph Layout — React Flow (`@xyflow/react`) + ELK.js
- **Decision:** Use `@xyflow/react` with `elkjs` (`layered` algorithm) for stage/phase/topic DAG layout, paired with an accessible tree/list view.
- **Rationale:** ELK.js handles multi-level hierarchical compound nodes (Stage → Phase → Topic) and long-range dependency edges cleanly, while lazy expansion keeps node counts small on ordinary laptops.

### ADR-04: C++ Code Execution Sandbox
- **Decision:** Ship Monaco Editor in **non-execution editing/example mode** by default; support an optional external Judge0/sandbox adapter only when `SANDBOX_API_URL` and `SANDBOX_API_KEY` are explicitly configured server-side.
- **Rationale:** Never execute untrusted C++ code on the application server and never expose execution keys to the browser.

### ADR-05: Local-First Guest Progress with Safe Migration
- **Decision:** Store unauthenticated progress in `localStorage` and provide an explicit conflict-resolution modal (`Keep Server`, `Use Local`, `Merge Completed`) on sign-in.
- **Rationale:** Supports zero-friction public exploration without silently overwriting existing account data.

---

## 2. Risks & Unresolved Decisions for Owner Review

| ID | Risk / Open Question | Impact | Proposed Mitigation / Decision Needed |
|---|---|---|---|
| **R-01** | **Local Workspace vs GitHub Repo Sync** | `z:\TestMeMan\DOCS\cpp-complete-roadmap` has uncommitted v1.1.0 edits on `master`, whereas `$env:TEMP\docs-migration-staging` is synced with `github/main` (`27e35dd`). | Develop cleanly on `feature/interactive-learning-platform` in the `github`-synced clone; optionally reconcile local `z:\TestMeMan\DOCS\` later. |
| **R-02** | **Node.js / PostgreSQL Availability in Dev Environment** | Backend + Prisma + Playwright require Node.js LTS, npm/pnpm, and PostgreSQL 16 (local or Docker). | Verify local toolchain (`node -v`, `docker -v`, `psql`) at start of Milestone 1. |
| **R-03** | **Email Delivery for Verification / Password Reset** | Production email verification requires an SMTP/Resend provider. | Use console/dev mail logger in local dev; keep email verification optional via env flag until SMTP is configured. |
| **R-04** | **Code Execution Sandbox Hosting** | Judge0 requires self-hosted Docker (privileged cgroups) or a paid API key. | Default to non-execution mode with clear UI notice until a sandbox endpoint is explicitly provisioned. |
| **R-05** | **Supplemental Exercises Labeling** | Source Markdown has exercises, but some topics lack MCQs/short-answer prompts. | Strictly label source-imported exercises as `authoritative` and any newly authored ones as `supplemental`. |
