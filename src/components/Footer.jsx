import { FiArrowUp } from "react-icons/fi";
import { PROFILE } from "../constants";
import SocialLinks from "./SocialLinks";

const Footer = () => (
  <footer className="border-t border-ink-800">
    <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
      <p className="text-sm text-neutral-500">
        © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
      </p>
      <div className="flex items-center gap-2">
        <SocialLinks />
        <a
          href="#top"
          className="ml-2 grid h-10 w-10 place-items-center rounded-lg border border-ink-700 text-neutral-400 hover:border-ink-600 hover:text-white"
          aria-label="Back to top"
        >
          <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
