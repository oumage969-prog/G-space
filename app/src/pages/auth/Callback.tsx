import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate("/");
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Authentication</p>
        <h1 className="mt-5 text-5xl font-semibold text-white">Processing sign in…</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">
          Your authentication callback is complete. You’ll be redirected to the main dashboard shortly.
        </p>
        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950/60 p-6 text-slate-400">
          <p>Tip: If redirect does not happen automatically, refresh the page or try signing in again.</p>
        </div>
      </div>
    </div>
  );
}
