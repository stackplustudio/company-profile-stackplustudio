const STEPS = [
  { step: "01", title: "Scope & Discovery", desc: "We align on business goals, target users, technical constraints, and clear deliverables before design begins." },
  { step: "02", title: "UI/UX & Architecture", desc: "Wireframes, visual systems, and data models are structured so every screen and workflow stays consistent." },
  { step: "03", title: "Build & Integration", desc: "Frontend, backend, CMS, and AI features are implemented with clean code and responsive layouts." },
  { step: "04", title: "QA & Launch", desc: "We validate accessibility, performance, and edge cases before deploying and handing over documentation." },
];

export default function WorkProcess() {
  return <section className="border-y border-line bg-surface py-20 sm:py-28">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end"><div className="max-w-3xl md:col-span-8"><p className="editorial-label mb-4">Our work process</p><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">From first conversation to launch.</h2></div><p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">Every project follows a transparent four-stage workflow so you always know what is being built and what comes next.</p></div>
      <div className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">{STEPS.map((item) => <article key={item.step} className="border-t border-line py-6 sm:py-7"><p className="mb-8 text-sm font-bold text-accent">{item.step}</p><h3 className="mb-3 text-xl font-semibold text-white">{item.title}</h3><p className="text-sm leading-6 text-ink">{item.desc}</p></article>)}</div>
    </div>
  </section>;
}
