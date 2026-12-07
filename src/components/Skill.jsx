import TechIcon from "./TechIcon";

// A single technology badge used in the Skills section.
export function Skill({ name }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-ink-700 bg-ink-950/60 px-3 py-2 text-sm text-neutral-200 transition-colors hover:border-ink-600 hover:text-white">
      <TechIcon name={name} className="h-4 w-4" />
      {name}
    </span>
  );
}

export default Skill;
