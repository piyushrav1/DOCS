import { CURRICULUM_VERSION } from "@cpp-roadmap/shared";
import {
  BookOpen,
  Compass,
  FolderGit2,
  Home,
  Layers,
  Menu,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { GlobalSearchModal } from "./GlobalSearchModal";

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled via fallback UI
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-12 max-w-lg rounded-lg border border-amber-500/30 bg-[#111827] p-6"
        >
          <h1 className="text-base font-semibold text-white">Something went wrong</h1>
          <p className="mt-2 text-sm text-slate-300">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: "" })}
            className="mt-4 rounded border border-slate-700 bg-[#172033] px-3 py-1.5 text-xs text-white"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const navItems = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/roadmap", label: "Interactive Roadmap", icon: Compass, end: false },
  { to: "/curriculum", label: "Curriculum Browser", icon: BookOpen, end: false },
  { to: "/specializations", label: "Specializations", icon: Layers, end: false },
  { to: "/projects", label: "Projects", icon: FolderGit2, end: false },
  { to: "/search", label: "Search", icon: Search, end: false },
];

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const renderNavLinks = (onNavigate?: () => void) =>
    navItems.map((item) => {
      const Icon = item.icon;
      return (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "border border-cyan-500/30 bg-[#172033] text-cyan-300"
                : "text-slate-300 hover:bg-[#172033]/60 hover:text-white"
            }`
          }
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{item.label}</span>
        </NavLink>
      );
    });

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F17] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0B0F17]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="rounded-md border border-slate-800 p-1.5 text-slate-300 hover:bg-[#172033] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Link to="/" className="flex items-center gap-2.5 text-white">
              <Terminal className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              <span className="font-semibold tracking-tight">C++ Complete Roadmap</span>
              <span className="hidden rounded border border-slate-700 bg-[#111827] px-2 py-0.5 font-mono text-[11px] text-cyan-300 sm:inline-block">
                v{CURRICULUM_VERSION}
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (headerQuery.trim()) {
                  navigate(`/search?q=${encodeURIComponent(headerQuery.trim())}`);
                }
              }}
              className="hidden items-center gap-2 rounded-md border border-slate-800 bg-[#111827] px-2.5 py-1 sm:flex"
            >
              <Search className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder="Quick search..."
                aria-label="Quick search"
                className="w-40 bg-transparent text-xs text-slate-100 placeholder-slate-500 focus:outline-none lg:w-56"
              />
            </form>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search modal"
              className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#111827] px-2.5 py-1.5 text-xs text-slate-300 hover:border-cyan-500/50 hover:text-white"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded border border-slate-700 bg-[#0B0F17] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 md:inline">
                Ctrl+K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <aside
          aria-label="Primary sidebar navigation"
          className="hidden w-60 shrink-0 border-r border-slate-800 bg-[#0B0F17] p-4 lg:block"
        >
          <nav className="space-y-1">{renderNavLinks()}</nav>
          <div className="mt-8 rounded-md border border-slate-800 bg-[#111827] p-3 text-xs text-slate-400">
            <div className="font-medium text-slate-200">Public Explorer</div>
            <p className="mt-1 leading-relaxed">
              Read-only curriculum mode. Progress tracking and study planning arrive in Milestone 2.
            </p>
          </div>
        </aside>

        {mobileOpen && (
          <div
            className="fixed inset-0 top-14 z-40 bg-black/60 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <nav
              aria-label="Mobile navigation"
              className="h-full w-64 border-r border-slate-800 bg-[#111827] p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-1">{renderNavLinks(() => setMobileOpen(false))}</div>
            </nav>
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-6 lg:px-8">
          <AppErrorBoundary>
            <Outlet />
          </AppErrorBoundary>
        </main>
      </div>

      <footer className="border-t border-slate-800 bg-[#0B0F17] py-6 text-xs text-slate-400">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-4 sm:flex-row sm:items-center lg:px-6">
          <div>
            Original educational curriculum licensed under{" "}
            <span className="text-slate-200">CC BY 4.0</span> · Platform source code licensed under{" "}
            <span className="text-slate-200">MIT</span> · Copyright © 2026 Piyush Ravi.
          </div>
          <div className="text-slate-500">
            Third-party resources retain their respective owners&apos; licenses and attributions.
          </div>
        </div>
      </footer>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
