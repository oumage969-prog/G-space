export default function SupportPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Support</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Need help? We’re here for you.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Explore our documentation, submit a request, or reach out to the G-space team directly.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Help center",
              description: "Search guides and troubleshooting articles across every product area.",
            },
            {
              title: "Contact support",
              description: "Open a ticket and get help from our support experts.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
              <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
