export default function AIPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">AI</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Create smarter workflows with AI.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Empower teams with AI-driven insights, automated collaboration, and adaptive experiences.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Generative experiences",
              detail: "Generate content, code, and designs with safety controls built into every workflow.",
            },
            {
              title: "Intelligent insights",
              detail: "Surface realtime recommendations and analytics from your product data.",
            },
            {
              title: "Automation hub",
              detail: "Connect AI to business processes with low-code automation and custom actions.",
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
