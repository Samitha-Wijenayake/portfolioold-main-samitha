import { FiArrowUpRight, FiGithub, FiCheck } from "react-icons/fi";
import { TbDeviceMobileCode } from "react-icons/tb";
import { LINKS, PROJECTS } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { TechChip } from "./TechIcon";

const Meta = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-500">
    <span>{project.year}</span>
    {project.role && (
      <>
        <span aria-hidden="true">·</span>
        <span className="text-neutral-400">{project.role}</span>
      </>
    )}
    {project.status && (
      <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] text-amber-300">
        {project.status}
      </span>
    )}
  </div>
);

const ProjectLinks = ({ project }) =>
  project.github || project.demo ? (
    <div className="mt-6 flex flex-wrap gap-2">
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary px-4 py-2">
          <FiGithub aria-hidden="true" /> Source
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary px-4 py-2">
          Live demo <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
    </div>
  ) : null;

const ProjectImage = ({ project, className = "" }) =>
  project.image ? (
    <div className={`relative overflow-hidden bg-ink-850 ${className}`}>
      <img
        src={project.image}
        alt={`Screenshot of ${project.title} (${project.subtitle})`}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
          `object-cover ${project.imagePosition ?? "object-top"}`
        }`}
      />
    </div>
  ) : (
    <div
      className={`grid place-items-center bg-ink-850 text-neutral-600 ${className}`}
      aria-hidden="true"
    >
      <TbDeviceMobileCode className="h-12 w-12" />
    </div>
  );

const FeaturedProject = ({ project, index }) => (
  <Reveal
    as="article"
    className="card group grid overflow-hidden hover:border-ink-600 lg:grid-cols-2"
  >
    <ProjectImage
      project={project}
      className={`aspect-[16/10] border-b border-ink-700/70 lg:aspect-auto lg:min-h-[360px] lg:border-b-0 ${
        index % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
      }`}
    />
    <div className="flex flex-col p-6 sm:p-8">
      <Meta project={project} />
      <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
      <p className="mt-1 text-sm text-accent">{project.subtitle}</p>
      <p className="mt-4 text-sm leading-relaxed text-neutral-400">{project.description}</p>

      <ul className="mt-5 space-y-2">
        {project.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-neutral-300">
            <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.stack.map((t) => (
          <li key={t}>
            <TechChip name={t} />
          </li>
        ))}
      </ul>
      <ProjectLinks project={project} />
    </div>
  </Reveal>
);

const ProjectCard = ({ project, delay }) => (
  <Reveal as="article" delay={delay} className="card card-hover group flex flex-col overflow-hidden">
    <ProjectImage project={project} className="aspect-[16/10] border-b border-ink-700/70" />
    <div className="flex flex-1 flex-col p-6">
      <Meta project={project} />
      <h3 className="mt-3 font-display text-lg font-semibold text-white">{project.title}</h3>
      <p className="mt-0.5 text-sm text-accent">{project.subtitle}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.stack.map((t) => (
          <li key={t}>
            <TechChip name={t} />
          </li>
        ))}
      </ul>
      <ProjectLinks project={project} />
    </div>
  </Reveal>
);

const Projects = () => {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-ink-800">
      <SectionHeading
        id="projects-title"
        index="04"
        eyebrow="Projects"
        title="Selected work"
        description="Full stack web, mobile and hardware projects, with my role on each."
      />

      <div className="space-y-6">
        {featured.map((p, i) => (
          <FeaturedProject key={`${p.title}-${p.subtitle}`} project={p} index={i} />
        ))}
      </div>

      <h3 className="mb-6 mt-16 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
        More projects
      </h3>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <ProjectCard key={p.title} project={p} delay={i * 0.05} />
        ))}
      </div>

      <Reveal className="mt-12 flex justify-center">
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <FiGithub aria-hidden="true" /> See more on GitHub
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
};

export default Projects;
