import { Link } from "react-router-dom";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Products</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Discover the apps that power modern teams.</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            Browse curated product suites for cloud operations, AI workflows, and immersive gaming experiences.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Cloud",
              description: "Secure infrastructure, platform automation, and elastic services for every team.",
              href: "/products/cloud",
            },
            {
              title: "AI",
              description: "Build smarter experiences with AI-powered tools, analytics, and workflows.",
              href: "/products/ai",
            },
            {
              title: "Gaming",
              description: "Create immersive game services, social experiences, and next-gen engagement.",
              href: "/products/gaming",
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.href}
              className="group rounded-3xl border border-slate-800 bg-slate-900/80 p-8 transition hover:-translate-y-1 hover:border-cyan-300 hover:bg-slate-800"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{item.title}</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-slate-300">{item.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-medium text-cyan-300">
                Explore {item.title}
              </span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
