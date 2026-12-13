import Link from "next/link";
import { Hand, Mail } from "lucide-react";
import { StipplePortrait } from "@/components/stipple-portrait";
import { HeroTerminal } from "@/components/hero-terminal";
import { Timeline } from "@/components/timeline";
import { ContactForm } from "@/components/contact-form";
import { RevealItem } from "@/components/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { otherProjects, profile, projects, research, skills } from "@/content/site";

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const tags = ["Node.js", "React", "MongoDB", "Local LLMs", "Tested", "Shipped"];

// Faint code fragments from Moucham's projects, scattered around the portrait.
const snippets = [
  { text: "npm test", x: "6%", y: "8%" },
  { text: "77 passed", x: "16%", y: "62%" },
  { text: "GET /api/goals 200", x: "6%", y: "76%", hideOnMobile: true },
  { text: "express@5", x: "26%", y: "94%", hideOnMobile: true },
  { text: "ollama run qwen2.5", x: "72%", y: "6%", hideOnMobile: true },
  { text: "F1 77.94%", x: "80%", y: "58%" },
  { text: "csp: strict", x: "70%", y: "80%" },
  { text: "faiss.search(q, k=5)", x: "74%", y: "26%", hideOnMobile: true },
  { text: "git push", x: "88%", y: "92%", hideOnMobile: true },
];

// The photo at public/portrait.jpg; if it is missing the portrait falls back to initials.
const portraitSrc = "/portrait.jpg";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className={`${container} text-center`}>
          <h1 aria-label={profile.headline} className="display text-[clamp(2.5rem,6.4vw,4.75rem)]">
            <span className="rise-line" aria-hidden>
              <span style={{ animationDelay: "80ms" }}>I build web apps,</span>
            </span>
            <span className="rise-line" aria-hidden>
              <span className="display-muted" style={{ animationDelay: "190ms" }}>
                test them &amp; ship them.
              </span>
            </span>
          </h1>
          <p className="fade-in mx-auto mt-4 max-w-xl text-text-muted [animation-delay:350ms] sm:text-lg">
            Full stack developer from {profile.location}. Node.js, React and MongoDB, with a little AI.
          </p>
          <div className="fade-in mt-7 flex flex-wrap justify-center gap-3 [animation-delay:450ms]">
            <Link href="#work" className="btn">
              See my work
            </Link>
            <Link href="#contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>
        </div>

        {/* Portrait with its floating notes */}
        <div className="relative mx-auto mt-6 w-full max-w-5xl px-5">
          <ul aria-hidden className="pointer-events-none absolute inset-0 font-mono text-[11px] text-text-dim sm:text-xs">
            {snippets.map((s, i) => (
              <li
                key={s.text}
                className={`drift absolute ${s.hideOnMobile ? "hidden sm:block" : ""}`}
                style={{ left: s.x, top: s.y, animationDelay: `${i * -0.7}s` }}
              >
                {s.text}
              </li>
            ))}
          </ul>

          <StipplePortrait
            src={portraitSrc}
            fallbackText="MB"
            label={`Portrait of ${profile.name}, drawn in dots`}
            className="relative mx-auto block aspect-[9/10] w-[min(78vw,380px)]"
          />

          {/* Handwritten note */}
          <div
            aria-hidden
            className="pop-in absolute top-[30%] left-[calc(50%-min(39vw,190px)-1rem)] hidden -translate-x-full text-right font-hand text-2xl leading-6 text-electric [animation-delay:1.4s] md:block"
          >
            <p>{profile.name},</p>
            <p>on the résumé</p>
            <svg width="92" height="34" viewBox="0 0 92 34" fill="none" className="mt-1 ml-auto">
              <path d="M4 6c14 20 44 26 78 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M74 17l9 7-10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Speech tag */}
          <p className="pop-in pill absolute top-[72%] right-4 h-10 w-max px-4 text-sm font-semibold whitespace-nowrap [animation-delay:1.7s] sm:right-[8%] lg:top-[38%] lg:right-auto lg:left-[calc(50%+min(34vw,165px))]">
            Hi, I&apos;m {profile.name.split(" ")[0]}
            <Hand aria-hidden size={20} className="wave fill-[#c9d3ff] text-electric" />
          </p>
        </div>

        <p className="fade-in mt-10 text-center text-sm text-text-muted [animation-delay:900ms]">
          <span aria-hidden className="mr-2 inline-block size-2 -translate-y-px rounded-full bg-[#22c55e]" />
          {profile.availability}
        </p>
      </section>

      {/* Intro */}
      <section aria-label="About" className="py-20 sm:py-28">
        <div className={`${container} grid gap-14 lg:grid-cols-12 lg:items-center`}>
          <div className="lg:col-span-6">
            <p className="text-2xl leading-[1.3] tracking-[-0.02em] text-text sm:text-[1.75rem]">{profile.intro}</p>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2" aria-label="Focus areas">
              {tags.map((t) => (
                <li key={t} className="slash-tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <HeroTerminal />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" aria-labelledby="work-title" className="py-20 sm:py-28">
        <div className={container}>
          <h2 id="work-title" className="display max-w-3xl text-[clamp(2.5rem,6vw,4.25rem)]">
            <span className="display-muted">Things I&apos;ve</span> <em>built, tested</em>{" "}
            <span className="display-muted">and shipped.</span>
          </h2>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {projects.map((p, i) => (
              <RevealItem key={p.slug} index={i % 2} className="overflow-hidden rounded-3xl border-[1.5px] border-text bg-white shadow-[0_3px_0_#111] transition-transform duration-300 hover:-translate-y-1">
                <article className="group relative flex h-full flex-col">
                  <div
                    aria-hidden
                    className="relative flex aspect-[16/9] items-end overflow-hidden border-b-[1.5px] border-text bg-ink-raised p-6 [background-image:radial-gradient(#00000024_1px,transparent_1.3px)] [background-size:9px_9px]"
                  >
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_bottom,#1f3dff40,transparent_70%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                    <p className="display relative text-6xl text-text sm:text-7xl">{p.facts[0].value}</p>
                    <p className="relative mb-2 ml-4 text-sm text-text-muted">{p.facts[0].label}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="text-2xl font-bold tracking-[-0.04em] text-sky">
                      <Link
                        href={`/work/${p.slug}`}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                      >
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-lg leading-snug text-text">{p.summary}</p>
                    <p className="mt-4 text-sm text-text-muted">{p.stack.join(", ")}</p>
                    <p className="mt-6 text-text-muted underline underline-offset-4 transition-colors group-hover:text-text">
                      Read the case study
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-3xl ring-sky ring-inset group-has-[a:focus-visible]:ring-4"
                  />
                </article>
              </RevealItem>
            ))}
          </ul>

          <h3 className="mt-20 text-2xl font-bold tracking-[-0.03em] text-text">Also built</h3>
          <ul className="mt-6 border-t border-line">
            {otherProjects.map((p) => (
              <li key={p.name} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8">
                <p className="text-xl font-semibold tracking-[-0.03em] text-sky md:col-span-3">{p.name}</p>
                <p className="text-text md:col-span-6">{p.description}</p>
                <p className="text-sm text-text-muted md:col-span-3">{p.stack.join(", ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Research */}
      <section id="research" aria-labelledby="research-title" className="border-y border-line bg-ink-sunk py-20 sm:py-28">
        <div className={container}>
          <h2 id="research-title" className="display max-w-3xl text-[clamp(2.5rem,6vw,4.25rem)]">
            <span className="display-muted">Research in</span> <em>Assamese NLP.</em>
          </h2>
          <p className="mt-5 max-w-2xl text-xl text-text-muted">
            Datasets, retrieval and careful model evaluation for a low-resource language.
          </p>
          <ul className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10">
            {research.map((r, i) => (
              <RevealItem key={r.title} index={i}>
                <p className="display text-7xl text-sky sm:text-8xl">{r.stat.value}</p>
                <p className="mt-2 text-sm text-text-muted">{r.stat.label}</p>
                <h3 className="mt-8 text-2xl leading-tight font-bold tracking-[-0.03em] text-text">{r.title}</h3>
                <p className="mt-2 text-sm text-text-muted">
                  {r.venue}. {r.note}.
                </p>
                <p className="mt-4 max-w-[62ch] text-text-muted">{r.summary}</p>
                {r.link && (
                  <a
                    href={r.link}
                    className="mt-5 inline-flex min-h-11 items-center text-text-muted underline underline-offset-4 hover:text-text"
                  >
                    Read the paper
                  </a>
                )}
              </RevealItem>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" aria-labelledby="experience-title" className="py-20 sm:py-28">
        <div className={container}>
          <h2 id="experience-title" className="display mb-14 max-w-3xl text-[clamp(2.5rem,6vw,4.25rem)]">
            <span className="display-muted">The road</span> <em>so far.</em>
          </h2>
          <Timeline />

          <div className="mt-24">
            <h3 className="text-2xl font-bold tracking-[-0.03em] text-text">Tools I work with</h3>
            <dl className="mt-8 border-t border-line">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-8">
                  <dt className="font-semibold text-sky md:col-span-3">{s.group}</dt>
                  <dd className="text-text md:col-span-9">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line bg-ink-sunk py-20 sm:py-28">
        <div className={`${container} grid gap-14 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h2 id="contact-title" className="display text-[clamp(2.75rem,6.5vw,4.5rem)]">
              <span className="display-muted">Hiring a</span> <em>web developer?</em>
            </h2>
            <p className="mt-6 max-w-[42ch] text-xl text-text-muted">
              Tell me about the team and the work. I&apos;m based in Assam, India and open to on-site, hybrid or
              remote roles.
            </p>
            <ul className="mt-10 space-y-1">
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center gap-3 break-all text-text hover:text-sky">
                  <Mail size={20} aria-hidden className="shrink-0 text-text-muted" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.github} className="inline-flex min-h-11 items-center gap-3 text-text hover:text-sky">
                  <GitHubIcon className="shrink-0 text-text-muted" />
                  github.com/Moucham2003
                </a>
              </li>
              <li>
                <a href={profile.linkedin} className="inline-flex min-h-11 items-center gap-3 text-text hover:text-sky">
                  <LinkedInIcon className="shrink-0 text-text-muted" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
