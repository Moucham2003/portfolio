import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { RevealItem } from "@/components/reveal";
import { projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.name}: ${project.tagline}`, description: project.summary };
}

// The shell (back link) is shared by every case study, so client navigations
// stay instant; the project itself streams in from the param.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 pb-24 sm:px-8 sm:pt-16">
      <Link
        href="/#work"
        className="inline-flex min-h-11 items-center gap-2 text-text-muted transition-colors hover:text-text"
      >
        <ArrowLeft size={18} aria-hidden />
        All work
      </Link>
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
    </div>
  );
}

function CaseStudySkeleton() {
  return (
    <div aria-hidden className="mt-8 max-w-3xl animate-pulse">
      <div className="h-5 w-48 bg-ink-raised" />
      <div className="mt-4 h-[clamp(2.75rem,8vw,5.5rem)] w-2/3 bg-ink-raised" />
      <div className="mt-6 h-24 bg-ink-raised" />
    </div>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="mt-8 max-w-3xl">
        <p className="fade-in text-text-muted">{project.tagline}</p>
        <h1 className="display mt-3 text-[clamp(3.25rem,10vw,7rem)]">
          <span className="rise-line">
            <span><em>{project.name}</em></span>
          </span>
        </h1>
        <p className="fade-in mt-6 text-xl text-text-muted [animation-delay:250ms]">{project.summary}</p>
        <div className="fade-in mt-8 flex flex-wrap gap-3 [animation-delay:350ms]">
          {project.live && (
            <a
              href={project.live}
              className="btn"
            >
              Open the live app
              <ArrowUpRight size={18} aria-hidden />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              className="btn btn-ghost"
            >
              <GitHubIcon size={18} />
              View the code
            </a>
          )}
        </div>
      </header>

      <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border-[1.5px] border-text bg-line shadow-[0_3px_0_#111] sm:grid-cols-3">
        {project.facts.map((f, i) => (
          <RevealItem key={f.label} index={i} className="bg-ink p-6">
            <p className="display text-5xl text-sky">{f.value}</p>
            <p className="mt-1 text-text-muted">{f.label}</p>
          </RevealItem>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <h2 className="text-text-muted">Built with</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            {project.stack.map((s) => (
              <li key={s} className="slash-tag">
                {s}
              </li>
            ))}
          </ul>
        </aside>
        <div className="space-y-12 lg:col-span-8">
          {project.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display text-4xl sm:text-5xl">{s.heading}</h2>
              {s.body && <p className="mt-4 max-w-[65ch] text-lg text-text-muted">{s.body}</p>}
              {s.points && (
                <ul className="mt-4 max-w-[65ch] space-y-3">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-lg text-text-muted">
                      <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-electric" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      <nav aria-label="Next project" className="mt-24 border-t border-line pt-10">
        <Link href={`/work/${next.slug}`} className="group inline-block">
          <span className="text-text-muted">Next project</span>
          <span className="display mt-2 flex items-center gap-3 text-5xl sm:text-6xl">
            {next.name}
            <ArrowUpRight
              aria-hidden
              size={30}
              className="text-text-muted transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-sky"
            />
          </span>
        </Link>
      </nav>
    </article>
  );
}
