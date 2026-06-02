const services = [
  { title: "Compute", description: "Virtual machines, containers, and serverless compute optimized for scale." },
  { title: "Storage", description: "Object storage, file shares, and archiving with enterprise durability." },
  { title: "Networking", description: "Global CDN, load balancing, and secure private connectivity." },
  { title: "AI & ML", description: "Pre-built models, managed training, and inference pipelines." },
  { title: "Security", description: "Identity, access management, and threat protection by default." },
  { title: "Databases", description: "Managed SQL, NoSQL, and caching with automatic backups." },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    desc: "Perfect for developers and small projects.",
    features: ["$200 free credits", "55+ free services", "5 GB storage", "Community support"],
    cta: "Start free",
  },
  {
    name: "Business",
    price: "$149",
    period: "/month",
    desc: "For growing teams and production workloads.",
    features: ["99.99% SLA", "10 TB storage", "24/7 support", "Advanced security"],
    cta: "Start trial",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations with custom requirements.",
    features: ["Dedicated infrastructure", "Unlimited storage", "Account manager", "Compliance support"],
    cta: "Contact sales",
  },
];

export default function CloudPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#062b6e] via-[#0050d8] to-[#0078d4] py-24">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.35),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.18),_transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-200">Cloud</p>
          <h1 className="mt-5 text-5xl font-semibold text-white">Cloud infrastructure built for modern teams.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-200">
            Run your apps on secure, fast, and reliable cloud services designed for scale and flexibility.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/10">
              <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
              <p className="mt-4 text-slate-300">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950/90 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Pricing</p>
            <h2 className="mt-3 text-4xl font-semibold text-white">Simple, transparent plans</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Start free and scale as your business grows with predictable cloud pricing.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name} className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 text-center shadow-xl shadow-slate-950/10">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">{plan.name}</p>
                <h3 className="mt-4 text-4xl font-semibold text-white">{plan.price}<span className="text-base font-medium text-slate-400">{plan.period}</span></h3>
                <p className="mt-4 text-slate-300">{plan.desc}</p>
                <ul className="mt-6 space-y-3 text-left text-slate-400">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 text-cyan-300">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-8 inline-flex rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
