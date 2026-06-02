export default function GamingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/20">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Gaming</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Launch immersive gaming experiences.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Build, host, and scale social gaming worlds with low-latency features and community-first tools.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Live services",
              detail: "Deploy multiplayer features, chat, and matchmaking at global scale.",
            },
            {
              title: "Player economy",
              detail: "Manage in-game commerce, rewards, and analytics in one place.",
            },
            {
              title: "Experiential design",
              detail: "Ship polished engagement loops with modern game UX and social components.",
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
