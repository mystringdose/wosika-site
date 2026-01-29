import React from "react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "263779551059";
const WHATSAPP_TEXT = encodeURIComponent(
  "Hi Wosika — I’m interested in Data Engineering / Cloud / AI Automation services. Can we chat?"
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

function LogoMark() {
  return (
    <motion.span
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="select-none text-xl font-semibold tracking-tight text-black md:text-2xl"
    >
      Wosika
    </motion.span>
  );
}

function Pillar({ label, title, desc, points }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.22em] text-black/55">{label}</p>
        <div className="h-px flex-1 bg-gradient-to-r from-black/0 via-black/10 to-black/0" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-black">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-black/70">{desc}</p>
      <ul className="mt-4 space-y-2 text-sm text-black/70">
        {points.map((p) => (
          <li key={p} className="flex gap-3">
            <span className="mt-[9px] h-[3px] w-[3px] shrink-0 rounded-full bg-black/50" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TopNav() {
  const items = [
    { label: "Services", href: "#services" },
    { label: "Method", href: "#method" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="flex items-center justify-between gap-6">
      <div className="flex items-center gap-3 text-black">
        <LogoMark />
      </div>

      <div className="hidden items-center gap-6 md:flex">
        {items.map((it) => (
          <a
            key={it.href}
            href={it.href}
            className="text-sm text-black/70 transition hover:text-black"
          >
            {it.label}
          </a>
        ))}
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-full border border-black/15 bg-black/5 px-4 py-2 text-sm font-medium text-black shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition hover:bg-black/10"
      >
        WhatsApp
      </a>
    </div>
  );
}

function Stat({ k, v }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-black/55">{k}</p>
      <p className="mt-2 text-base font-semibold text-black">{v}</p>
    </div>
  );
}

export default function WosikaOnePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=General+Sans:wght@400;500;600;700&display=swap');
        :root{ color-scheme: light; }
        html{ scroll-behavior:smooth; }
        body{ font-family: 'General Sans', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; }
      `}</style>

      {/* Ambient */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-black/5 blur-3xl" />
        <div className="absolute bottom-[-220px] right-[-220px] h-[520px] w-[520px] rounded-full bg-black/[0.035] blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <TopNav />
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative">
          <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 md:pt-24">
            <motion.p
              className="text-xs uppercase tracking-[0.32em] text-black/55"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              create · build · sustain
            </motion.p>

            <motion.h1
              className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Coherent, human-centred systems for the AI era.
            </motion.h1>

            <motion.p
              className="mt-5 max-w-2xl text-base leading-relaxed text-black/75 md:text-lg"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
            >
              Wosika is a digital agency serving teams across data engineering,
              cloud/platform engineering, AI, and automation. We connect infrastructure, intelligence, and design so your
              systems scale without chaos.
            </motion.p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Start a WhatsApp chat
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-black/5 px-6 py-3 text-sm font-medium text-black/90 transition hover:bg-black/10"
              >
                Explore services
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Stat k="Focus" v="Data · Cloud · AI Automation" />
              <Stat k="Region" v="Sub-Saharan Africa" />
              <Stat k="Approach" v="Human-centred systems" />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="relative border-t border-black/10">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-black/55">Service architecture</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  Three layers. One resilient ecosystem.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-black/70">
                Most transformations fail when technology, data, and design operate in silos. We build integrated layers where
                each reinforces the next.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Pillar
                label="Intelligence & Automation"
                title="AI agents, workflows, and search readiness"
                desc="Reduce manual work, improve clarity, and make your organization AI-readable."
                points={[
                  "AI agents for support, internal knowledge, and integrations",
                  "Automation for repetitive processes and approvals",
                  "AI visibility & content structuring for LLM search",
                ]}
              />
              <Pillar
                label="Data & Platform Foundations"
                title="Data engineering, cloud & platform engineering"
                desc="Secure, scalable foundations for data products, analytics, and AI workloads."
                points={[
                  "Data pipelines (ETL/ELT), orchestration, and streaming foundations",
                  "Cloud architecture, CI/CD, reliability and cost optimisation",
                  "Platform engineering patterns for self-service teams",
                ]}
              />
              <Pillar
                label="Design & Experience"
                title="UX/UI for systems people trust"
                desc="Design that makes complex systems usable—by humans, not just engineers."
                points={[
                  "UX research, flows, and high-fidelity UI",
                  "Design systems for consistency and speed",
                  "Service design across people, process, and tech",
                ]}
              />
            </div>
          </div>
        </section>

        {/* Method */}
        <section id="method" className="relative border-t border-black/10">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-black/55">How we work</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  Simple. Cyclical. Rigorous.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-black/70">
                  We start with context—not tools. Then we design for humans, engineer with care, and scale responsibly.
                </p>

                <div className="mt-8 space-y-3">
                  {["Understand the system", "Design for people", "Build with care", "Scale responsibly"].map((step, i) => (
                    <div
                      key={step}
                      className="flex items-start gap-4 rounded-2xl border border-black/10 bg-black/[0.02] p-4"
                    >
                      <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-black/15 bg-black/5 text-xs font-semibold text-black/90">
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black">{step}</p>
                        <p className="mt-1 text-sm text-black/70">
                          {i === 0 && "Map the landscape before committing to architecture."}
                          {i === 1 && "Ensure the solution fits the user and operating reality."}
                          {i === 2 && "Implement lean, secure systems with clear ownership."}
                          {i === 3 && "Improve reliability, performance, and governance over time."}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-6">
                <p className="text-xs uppercase tracking-[0.32em] text-black/55">Principle</p>
                <h3 className="mt-3 text-xl font-semibold text-black">
                  Intelligence needs infrastructure—both need design.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-black/70">
                  AI is only valuable when it runs on dependable platforms and data. And platforms only succeed when people can
                  use them. We build the engine, body, and human layer together.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {["Faster delivery", "Lower operational load", "Clearer decisions", "Better user trust"].map((v) => (
                    <div key={v} className="rounded-2xl border border-black/10 bg-black/[0.02] p-4">
                      <p className="text-sm font-semibold text-black">{v}</p>
                      <p className="mt-1 text-sm text-black/70">
                        Measurable outcomes through integrated systems—not isolated projects.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proof / Work */}
        <section id="work" className="relative border-t border-black/10">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-black/55">Why partner with Wosika</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  Clarity in an era of complexity.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-black/70">
                Holistic delivery for teams that need modern capability without vendor noise or bloated process.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  t: "Holistic approach",
                  d: "We connect AI (engine), cloud/data (infrastructure), and experience (human layer).",
                },
                {
                  t: "Future-ready",
                  d: "Prepare your data, platforms, and teams for the AI age and the next generation of search.",
                },
                {
                  t: "Human-centric",
                  d: "Technology should serve people. We build systems users trust, adopt, and sustain.",
                },
              ].map((c) => (
                <div key={c.t} className="rounded-2xl border border-black/10 bg-black/[0.03] p-6">
                  <p className="text-sm font-semibold text-black">{c.t}</p>
                  <p className="mt-2 text-sm leading-relaxed text-black/70">{c.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-black/10 bg-black/[0.03] p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-black/55">Ready to build a coherent system?</p>
                  <p className="mt-2 text-lg font-semibold text-black">Tell us what you’re trying to change.</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    WhatsApp Wosika
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative border-t border-black/10">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-black/55">Contact</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  Let’s build something durable.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-black/70">
                  If you’re modernising data, cloud platforms, or automating operations with AI, we’ll help you move from
                  fragmented tools to coherent systems.
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-black/55">Website</p>
                    <a
                      className="mt-1 block text-sm text-black hover:underline"
                      href="https://www.wo-sika.com"
                      target="_blank"
                      rel="noreferrer"
                    >
                      wo-sika.com
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-black/55">Email</p>
                    <a className="mt-1 block text-sm text-black hover:underline" href="mailto:hello@wo-sika.com">
                      hello@wo-sika.com
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-black/55">WhatsApp</p>
                    <a className="mt-1 block text-sm text-black hover:underline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                      +{WHATSAPP_NUMBER}
                    </a>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Open WhatsApp Web
                  </a>
                  <p className="mt-3 text-xs leading-relaxed text-black/55">
                    Tip: If WhatsApp Desktop is installed, it may open automatically. Otherwise this opens WhatsApp Web in your
                    browser.
                  </p>
                </div>
              </div>
            </div>

            <footer className="mt-14 flex flex-col gap-3 border-t border-black/10 pt-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3 text-black">
                <LogoMark />
              </div>
              <p className="text-xs text-black/55">© {new Date().getFullYear()} Wosika. create.build.sustain</p>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}