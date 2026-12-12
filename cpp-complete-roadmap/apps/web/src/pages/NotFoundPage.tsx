import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="mx-auto my-16 max-w-md rounded-lg border border-slate-800 bg-[#111827] p-8 text-center">
      <div className="font-mono text-sm text-cyan-400">404</div>
      <h1 className="mt-2 text-xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 text-xs text-slate-400">
        The requested route does not exist in the C++ Complete Roadmap explorer.
      </p>
      <div className="mt-5 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-md bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Go Home
        </Link>
        <Link
          to="/roadmap"
          className="rounded-md border border-slate-700 bg-[#172033] px-3.5 py-2 text-xs font-medium text-slate-100"
        >
          Open Roadmap
        </Link>
      </div>
    </div>
  );
}
