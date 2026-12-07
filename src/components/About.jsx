import { FiLayers, FiSmartphone, FiUsers, FiCpu } from "react-icons/fi";
import { ABOUT_POINTS } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const ICONS = [FiLayers, FiSmartphone, FiUsers, FiCpu];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="section border-t border-ink-800">
    <SectionHeading
      id="about-title"
      index="01"
      eyebrow="About"
      title="A software engineer who ships the whole product."
      description="I build real products in production, alongside a B.Sc. (Hons) in IT at the University of Moratuwa. I enjoy hard problems, work well in teams, and am especially interested in scalable systems and applied AI."
    />

    <div className="grid gap-4 sm:grid-cols-2">
      {ABOUT_POINTS.map((point, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <Reveal key={point.title} delay={i * 0.05} className="card card-hover p-6">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-white">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">{point.text}</p>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default About;
