# Development Guide — C++ Complete Roadmap Platform

## Prerequisites
- **Node.js** LTS (`>= 20.0.0`, tested with `v24.16.0`)
- **pnpm** (`9.x`)
- **Python** `3.10+` (for `scripts/validate_roadmap.py`)
- **Docker Desktop / PostgreSQL 16** (required for `pnpm db:up` and `pnpm db:migrate` starting in Gate 2)

## Setup
```bash
cd cpp-complete-roadmap
cp .env.example .env
pnpm install
```

## Common Commands
| Command | Purpose |
|---|---|
| `pnpm dev` | Run API (`:4000`) and Web (`:5173`) concurrently |
| `pnpm dev:web` | Run Vite React frontend only |
| `pnpm dev:api` | Run Express TypeScript API only |
| `pnpm build` | Build all workspace packages and apps |
| `pnpm typecheck` | Run strict TypeScript checks across all workspaces |
| `pnpm lint` | Run ESLint across TypeScript/TSX sources |
| `pnpm format:check` | Check Prettier formatting |
| `pnpm test` | Run Vitest unit & integration test suites |
| `pnpm test:coverage` | Run Vitest with V8 coverage |
| `pnpm db:up` / `pnpm db:down` | Start / stop PostgreSQL 16 via Docker Compose |
| `pnpm db:validate` | Validate `prisma/schema.prisma` |
| `pnpm db:migrate` | Run Prisma migrations against PostgreSQL |
| `pnpm curriculum:validate` | Run Python curriculum integrity validator |
| `pnpm curriculum:import` | Run curriculum importer CLI |

