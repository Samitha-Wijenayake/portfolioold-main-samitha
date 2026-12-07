import { FiMapPin, FiTrendingUp } from "react-icons/fi";
import { EXPERIENCE } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { TechChip } from "./TechIcon";

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="section border-t border-ink-800">
    <SectionHeading
      id="experience-title"
      index="02"
      eyebrow="Experience"
      title="Where I've worked"
      description="Professional software engineering on healthcare, legal and business platforms."
    />

    <ol className="relative space-y-6 border-l border-ink-700 pl-6 sm:pl-8">
      {EXPERIENCE.map((job, i) => (
        <li key={job.company} className="relative">
          <span
            className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-ink-950 sm:-left-[39px] ${
              job.current ? "bg-accent" : "bg-ink-600"
            }`}
            aria-hidden="true"
          />
          <Reveal as="article" delay={i * 0.05} className="card card-hover p-6 sm:p-8">
            <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl font-semibold text-white">{job.company}</h3>
                  {job.current && (
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      Current
                    </span>
                  )}
                  {job.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                      <FiTrendingUp aria-hidden="true" /> {job.badge}
                    </span>
                  )}
                </div>
                {job.location && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-neutral-500">
                    <FiMapPin aria-hidden="true" /> {job.location}
                  </p>
                )}
              </div>

              <ul className="space-y-1 md:text-right">
                {job.roles.map((r) => (
                  <li key={r.title}>
                    <p className="text-sm font-medium text-accent">{r.title}</p>
                    <p className="font-mono text-xs text-neutral-500">{r.period}</p>
                  </li>
                ))}
              </ul>
            </header>

            <ul className="mt-6 space-y-3">
              {job.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
              {job.stack.map((t) => (
                <li key={t}>
                  <TechChip name={t} />
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
