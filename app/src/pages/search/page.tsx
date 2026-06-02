import { useMemo, useState } from "react";

const resourceItems = [
  {
    title: "GagaSpace AI Suite",
    category: "Product",
    description: "AI tools for teams that need intelligent workflows and automation.",
  },
  {
    title: "CloudSync Pro",
    category: "App",
    description: "Secure file sync across devices with enterprise-grade controls.",
  },
  {
    title: "Developer Docs",
    category: "Docs",
    description: "API references, SDK guides, and starter examples to build faster.",
  },
  {
    title: "Support Center",
    category: "Help",
    description: "Get troubleshooting articles, contact options, and onboarding guides.",
  },
  {
    title: "Nebula Engine",
    category: "App",
    description: "Build immersive multiplayer experiences with low-latency game tools.",
  },
  {
    title: "LearnPath AI",
    category: "Product",
    description: "Adaptive learning experiences that personalize training content.",
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    return resourceItems.filter((item) =>
      [item.title, item.category, item.description].some((text) =>
        text.toLowerCase().includes(normalized),
      ),
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-4xl space-y-10">
        <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Search</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Find what you need across G-space.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Search products, docs, and support resources from a single location.
          </p>
        </section>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/10">
          <label className="block text-sm font-medium text-slate-300" htmlFor="search-query">
            Search G-space
          </label>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <input
              id="search-query"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, docs, or help articles"
              className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-5 py-4 text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/20"
            />
            <button
              type="button"
              className="inline-flex shrink-0 items-center justify-center rounded-3xl bg-cyan-300 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              onClick={() => setQuery(query)}
            >
              Search
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {query ? (
            results.length > 0 ? (
              results.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/10"
                >
                  <div className="flex items-center justify-between gap-6 flex-wrap">
                    <div>
                      <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">{item.category}</p>
                      <h2 className="mt-4 text-2xl font-semibold text-white">{item.title}</h2>
                    </div>
                    <span className="rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300">
                      Search result
                    </span>
                  </div>
                  <p className="mt-4 max-w-3xl text-slate-300">{item.description}</p>
                </article>
              ))
            ) : (
              <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 text-slate-300 shadow-xl shadow-slate-950/10">
                <p className="text-lg">No results found for <span className="text-white">"{query}"</span>.</p>
                <p className="mt-3 text-slate-500">Try a different term like “AI”, “Cloud”, or “Support”.</p>
              </div>
            )
          ) : (
            <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 text-slate-300 shadow-xl shadow-slate-950/10">
              <p className="text-lg text-white">Start typing to search the G-space ecosystem.</p>
              <p className="mt-3 text-slate-500">You can look for apps, docs, or support resources.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
