import { FaGithub, FaLinkedin, FaHackerrank, FaMedium } from "react-icons/fa";
import { LINKS } from "../constants";

const SOCIALS = [
  { label: "GitHub", href: LINKS.github, Icon: FaGithub },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: FaLinkedin },
  { label: "HackerRank", href: LINKS.hackerrank, Icon: FaHackerrank },
  { label: "Medium", href: LINKS.medium, Icon: FaMedium },
];

const SocialLinks = ({ className = "" }) => (
  <ul className={`flex items-center gap-1 ${className}`}>
    {SOCIALS.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} profile`}
          title={label}
          className="grid h-10 w-10 place-items-center rounded-lg text-neutral-400 transition-colors hover:bg-ink-800 hover:text-white"
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
