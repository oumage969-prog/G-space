export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Solutions</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Solutions for every team and industry.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Discover packaged workflows for product teams, operations, and growth organizations.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Enterprise",
              detail: "Secure collaboration for distributed teams with governance and compliance baked in.",
            },
            {
              title: "Startup",
              detail: "Launch faster with integrated tools for growth, analytics, and automation.",
            },
            {
              title: "Creator",
              detail: "Monetize content, connect communities, and deliver delightful user experiences.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
              <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
