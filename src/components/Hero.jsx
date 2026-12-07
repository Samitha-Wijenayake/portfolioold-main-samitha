import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import profilePic from "../assets/optimized/profile.webp";
import { LINKS, PROFILE, QUICK_FACTS } from "../constants";
import SocialLinks from "./SocialLinks";
import { TechChip } from "./TechIcon";

const CORE_STACK = ["Angular", "Next.js", "Nest.js", ".NET (C#)", "PostgreSQL"];

const Hero = () => {
  const reduce = useReducedMotion();
  const fade = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] },
        };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid max-w-content items-center gap-12 px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-40 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900 px-3 py-1 text-xs font-medium text-neutral-300"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </motion.p>

          <motion.h1
            {...fade(0.05)}
            id="hero-title"
            className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            {...fade(0.1)}
            className="mt-4 font-display text-xl font-medium text-neutral-300 sm:text-2xl"
          >
            Software Engineer | AI Engineer{" "}
            <span className="text-accent">| Frontend Engineer</span>| Backend Engineer
          </motion.p>

          <motion.p {...fade(0.15)} className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400">
            {PROFILE.summary}
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-6 flex flex-wrap gap-2" aria-label="Core stack">
            {CORE_STACK.map((t) => (
              <TechChip key={t} name={t} />
            ))}
          </motion.div>

          <motion.div {...fade(0.25)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#projects" className="btn-primary group">
              View Projects
              <FiArrowRight
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FiDownload aria-hidden="true" /> Download CV
            </a>
            <a href="#contact" className="btn-ghost">
              <FiMail aria-hidden="true" /> Contact Me
            </a>
          </motion.div>

          <motion.div {...fade(0.3)} className="mt-8 flex items-center gap-4">
            <SocialLinks className="-ml-2.5" />
            <span className="h-5 w-px bg-ink-700" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-sm text-neutral-500">
              <FiMapPin aria-hidden="true" /> {PROFILE.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.97 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.7, delay: 0.15 },
              })}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="card overflow-hidden p-2">
            <div className="overflow-hidden rounded-xl">
              <img
                src={profilePic}
                alt="Portrait of Samitha Wijenayake"
                width="752"
                height="839"
                className="aspect-[4/4.2] w-full object-cover object-top"
              />
            </div>
            <dl className="grid grid-cols-3 divide-x divide-ink-700/70 pt-2">
              {QUICK_FACTS.map((f) => (
                <div key={f.label} className="px-3 py-3 text-center">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-neutral-100">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
