import { EDUCATION } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const Education = () => (
  <section id="education" aria-labelledby="education-title" className="section border-t border-ink-800">
    <SectionHeading id="education-title" index="05" eyebrow="Education" title="Academic background" />

    <ol className="relative space-y-6 border-l border-ink-700 pl-6 sm:pl-8">
      {EDUCATION.map((edu, i) => (
        <li key={edu.school} className="relative">
          <span
            className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-ink-950 sm:-left-[39px] ${
              i === 0 ? "bg-accent" : "bg-ink-600"
            }`}
            aria-hidden="true"
          />
          <Reveal delay={i * 0.05} className="card card-hover p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <img
                src={edu.logo}
                alt=""
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-1"
              />
              <div className="flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-lg font-semibold text-white">{edu.qualification}</h3>
                  <span className="font-mono text-xs text-neutral-500">{edu.period}</span>
                </div>
                <p className="mt-1 text-sm text-accent">{edu.school}</p>
                <ul className="mt-4 space-y-1.5">
                  {edu.details.map((d) => (
                    <li key={d} className="text-sm leading-relaxed text-neutral-400">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

export default Education;
