import { FiAward, FiUsers, FiHeart } from "react-icons/fi";
import { LEADERSHIP } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const KIND = {
  leadership: { Icon: FiUsers, label: "Leadership" },
  community: { Icon: FiHeart, label: "Community" },
  award: { Icon: FiAward, label: "Award" },
};

const Leadership = () => (
  <section id="leadership" aria-labelledby="leadership-title" className="section border-t border-ink-800">
    <SectionHeading
      id="leadership-title"
      index="06"
      eyebrow="Leadership & Activities"
      title="Beyond the code"
      description="Organizing for the faculty, leading community projects, and competing for the university."
    />

    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {LEADERSHIP.map((item, i) => {
        const { Icon, label } = KIND[item.kind] ?? KIND.leadership;
        const isAward = item.kind === "award";
        return (
          <Reveal
            as="li"
            key={item.role}
            delay={(i % 3) * 0.05}
            className={`card card-hover flex flex-col p-6 ${
              isAward ? "border-amber-400/25 md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`grid h-10 w-10 place-items-center rounded-lg ${
                  isAward ? "bg-amber-400/10 text-amber-300" : "bg-accent-soft text-accent"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                {label}
              </span>
            </div>
            <h3 className="mt-5 font-display text-base font-semibold leading-snug text-white">
              {item.role}
            </h3>
            <p className="mt-1.5 text-sm text-neutral-400">{item.org}</p>
            {item.detail && <p className="mt-3 text-sm text-neutral-300">{item.detail}</p>}
            {item.period && (
              <p className="mt-auto pt-4 font-mono text-xs text-neutral-500">{item.period}</p>
            )}
          </Reveal>
        );
      })}
    </ul>
  </section>
);

export default Leadership;
