import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { CURRICULUM_VERSION } from "@cpp-roadmap/shared";
import { Terminal, CheckCircle2, AlertCircle, Layers } from "lucide-react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { fetchApiHealth } from "./lib/api";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function FoundationHome() {
  const healthQuery = useQuery({
    queryKey: ["api-health"],
    queryFn: fetchApiHealth,
  });

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100">
      <header className="border-b border-slate-800 bg-[#111827]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Terminal className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            <span className="font-semibold tracking-tight">C++ Complete Roadmap</span>
            <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300">
              v{CURRICULUM_VERSION}
            </span>
          </div>
          <span className="text-xs text-slate-400">Milestone 1 · Gate 1 Foundation</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="rounded-lg border border-slate-800 bg-[#111827] p-8">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-cyan-400">
            <Layers className="h-4 w-4" aria-hidden="true" />
            Interactive Learning Platform
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Beginner-to-Expert C++ Curriculum Platform
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Monorepo workspace foundation initialized with React 19, TypeScript strict mode, Express
            API, Zod validation, and PostgreSQL schema readiness. Curriculum import and interactive
            roadmap explorer follow in Gates 2–4.
          </p>

          <div className="mt-6 rounded-md border border-slate-800 bg-[#0B0F17] p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Backend Health Status
            </div>
            {healthQuery.isPending && (
              <p className="mt-2 font-mono text-xs text-slate-400">Checking /api/v1/health...</p>
            )}
            {healthQuery.isSuccess && (
              <div className="mt-2 flex items-center gap-2 font-mono text-xs text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  OK · {healthQuery.data.service} · curriculum v{healthQuery.data.curriculumVersion}
                </span>
              </div>
            )}
            {healthQuery.isError && (
              <div className="mt-2 flex items-center gap-2 font-mono text-xs text-amber-400">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>API offline (start with pnpm dev:api)</span>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FoundationHome />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
