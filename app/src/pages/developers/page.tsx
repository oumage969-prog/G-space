const tools = [
  { title: "GagaCode IDE", desc: "A powerful code editor with AI-assisted completions and debugging.", badge: "Free" },
  { title: "GagaRepos", desc: "Unlimited Git repositories with CI/CD and team collaboration.", badge: "Free tier" },
  { title: "GagaCloud APIs", desc: "REST and GraphQL APIs for every GagaCloud service.", badge: "Docs" },
  { title: "GagaPackages", desc: "Universal package management for npm, NuGet, Maven, and Docker.", badge: "Free" },
  { title: "GagaCLI", desc: "Command-line tooling to manage GagaSpace resources from your terminal.", badge: "Open source" },
  { title: "GagaAI SDK", desc: "Build AI apps with models, fine-tuning, and vector search.", badge: "New" },
];

const sdkLanguages = [
  "JavaScript/TypeScript",
  "Python",
  "Go",
  "Java",
  "C# / .NET",
  "Rust",
];

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1e2a] via-[#061720] to-[#001012] py-24">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.25),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(163,230,53,0.2),_transparent_30%)]" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Developers</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Build faster with the GagaSpace developer platform.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Access APIs, SDKs, CLI tools, and documentation designed to help teams ship production-ready apps.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div key={tool.title} className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-white">{tool.title}</h2>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase text-cyan-300">{tool.badge}</span>
              </div>
              <p className="mt-4 text-slate-300">{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900/90 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">SDKs</p>
              <h2 className="mt-3 text-4xl font-semibold text-white">Build in your language of choice</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {sdkLanguages.map((lang) => (
                <span key={lang} className="rounded-full border border-slate-800 bg-slate-950 px-4 py-2 text-sm text-slate-300">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 text-center shadow-xl shadow-slate-950/10">
          <h2 className="text-3xl font-semibold text-white">Start building with GagaSpace today</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Sign up for a developer account, get access to tools and documentation, and ship apps faster.
          </p>
        </div>
      </section>
    </div>
  );
}
