const apps = [
  {
    name: "GeGe Wallet",
    tagline: "Smart personal finance & budget tracker",
    category: "Finance · Bangladesh",
    badge: "Live",
    desc: "Track spending, set budgets, and visualize financial health in BDT with smart automation.",
    href: "https://gege-wallet.firebaseapp.com/",
    emoji: "💳",
    bg: "from-[#0a4f1e] to-[#00c23e]",
  },
  {
    name: "GhumNai",
    tagline: "Night delivery marketplace for Dhaka",
    category: "Marketplace · Bangladesh",
    badge: "Live",
    desc: "24/7 local delivery with live GPS tracking and cash-on-delivery convenience.",
    href: "https://ghumnai.firebaseapp.com/",
    emoji: "🌙",
    bg: "from-[#0d1b3e] to-[#1e40af]",
  },
  {
    name: "Ouma Ge Org",
    tagline: "Global education & business ecosystem",
    category: "Education · Consulting",
    badge: "Live",
    desc: "Scholarship guidance, business advisory, and global student support in one hub.",
    href: "https://oumage99.firebaseapp.com/",
    emoji: "🎓",
    bg: "from-[#3b0764] to-[#7c3aed]",
  },
  {
    name: "GagaChat",
    tagline: "Real-time AI messaging platform",
    category: "Messaging · Collaboration",
    badge: "Live",
    desc: "Smart chat with AI reply suggestions, group channels, and file sharing.",
    href: "https://gagachat-app.firebaseapp.com/",
    emoji: "💬",
    bg: "from-[#0c3547] to-[#0891b2]",
  },
];

export default function AppsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden bg-slate-950 py-24">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-cyan-500 via-cyan-700 to-slate-950" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Apps</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">The G-space ecosystem, built for every team.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Discover applications designed to boost productivity, support creativity, and power collaboration across every workflow.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {apps.map((app) => (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 transition hover:-translate-y-1 hover:border-cyan-300"
              style={{ backgroundImage: `linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.95))` }}
            >
              <div className={`inline-flex rounded-full bg-gradient-to-br ${app.bg} px-4 py-2 text-sm font-semibold text-white`}>{app.emoji} {app.badge}</div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">{app.category}</p>
                  <h2 className="mt-4 text-3xl font-semibold text-white">{app.name}</h2>
                </div>
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs uppercase text-slate-400">Live</span>
              </div>
              <p className="mt-6 text-slate-300">{app.desc}</p>
              <div className="mt-8 flex items-center gap-3 text-cyan-300 font-medium">
                Learn more →
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
