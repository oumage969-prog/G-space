export default function AboutPage() {
  const values = [
    { title: "Innovation", text: "We push the boundaries of what technology can do for people." },
    { title: "Inclusion", text: "We build products that work for everyone, everywhere." },
    { title: "Sustainability", text: "Carbon-negative by 2030 and water-positive across our footprint." },
    { title: "Impact", text: "Technology should empower every person on the planet." },
  ];

  const awards = [
    { label: "Fortune 500 Most Admired", year: "2026" },
    { label: "Gartner Leader", year: "2026" },
    { label: "Forbes AI 50", year: "2026" },
    { label: "Best Place to Work", year: "2026" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001a04] via-[#002e09] to-[#062b6e] py-24">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(163,230,53,0.2),_transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">About GagaSpace</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Building software for the next generation of creators.</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            GagaSpace powers apps, cloud services, and developer tools designed to help teams move faster, stay secure, and scale sustainably.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {values.map((value) => (
            <div key={value.title} className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/10">
              <h2 className="text-2xl font-semibold text-white">{value.title}</h2>
              <p className="mt-4 text-slate-300">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900/90 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Recognition</p>
            <h2 className="mt-3 text-4xl font-semibold text-white">Award-winning impact</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Trusted by teams around the world for innovation, reliability, and enterprise-ready solutions.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((award) => (
              <div key={award.label} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400">{award.year}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{award.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-10 text-center shadow-xl shadow-slate-950/10">
          <h2 className="text-3xl font-semibold text-white">Careers at GagaSpace</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Join a global team building AI-first products, cloud infrastructure, and developer tools for the future.
          </p>
        </div>
      </section>
    </div>
  );
}
