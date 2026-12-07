import Reveal from "./Reveal";

const SectionHeading = ({ index, eyebrow, title, description, id }) => (
  <Reveal className="mb-12 max-w-2xl">
    <p className="eyebrow">
      <span className="text-neutral-500">{index} /</span> {eyebrow}
    </p>
    <h2
      id={id}
      className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
    >
      {title}
    </h2>
    {description && <p className="mt-4 text-base leading-relaxed text-neutral-400">{description}</p>}
  </Reveal>
);

export default SectionHeading;
