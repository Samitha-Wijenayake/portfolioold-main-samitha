import { SKILL_GROUPS } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { Skill } from "./Skill";

const Technologies = () => (
  <section id="skills" aria-labelledby="skills-title" className="section border-t border-ink-800">
    <SectionHeading
      id="skills-title"
      index="03"
      eyebrow="Skills"
      title="Technical toolkit"
      description="The languages, frameworks, platforms and practices I use in professional and personal work."
    />

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SKILL_GROUPS.map((group, i) => (
        <Reveal key={group.title} delay={(i % 3) * 0.05} className="card card-hover p-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
            {group.title}
          </h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}>
                <Skill name={item} />
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Technologies;
