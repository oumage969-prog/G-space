import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 text-center text-slate-200">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Page not found</p>
      <h1 className="text-5xl font-semibold text-white">404</h1>
      <p className="max-w-xl text-base leading-7 text-slate-300">
        The page you’re looking for doesn’t exist yet. Head back to the home experience and discover the latest product updates.
      </p>
      <Link
        to="/"
        className="inline-flex rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
      >
        Back to home
      </Link>
    </div>
  );
}
