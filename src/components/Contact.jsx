import { useState } from "react";
import emailjs from "emailjs-com";
import { FiMail, FiPhone, FiMapPin, FiCopy, FiCheck, FiSend, FiDownload } from "react-icons/fi";
import { LINKS, PROFILE } from "../constants";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import SocialLinks from "./SocialLinks";

// EmailJS configuration (unchanged from the original site)
const EMAILJS_SERVICE_ID = "service_qtkpad9";
const EMAILJS_TEMPLATE_ID = "template_zihdy7d";
const EMAILJS_PUBLIC_KEY = "4qyBHt5XL9aHcIHho";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    const { name, email, message } = form;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all the fields.");
      return;
    }

    setLoading(true);
    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, to_name: PROFILE.name, message, reply_to: email },
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setSuccess("Thanks! Your message has been sent. I'll get back to you soon.");
          setForm({ name: "", email: "", message: "" });
          setTimeout(() => setSuccess(""), 6000);
        },
        () => setError(`Couldn't send the message. Please email me directly at ${LINKS.email}.`)
      )
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-ink-800">
      <SectionHeading
        id="contact-title"
        index="07"
        eyebrow="Contact"
        title="Let's work together."
        description="I'm actively looking for Software Engineering opportunities. If you're hiring or want to talk about a project, my inbox is always open and I'll reply promptly."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="card flex flex-col p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Email</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${LINKS.email}`}
              className="break-all font-display text-xl font-semibold text-white underline decoration-ink-600 underline-offset-4 transition-colors hover:decoration-accent sm:text-2xl"
            >
              {LINKS.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="grid h-9 w-9 place-items-center rounded-lg text-neutral-400 hover:bg-ink-800 hover:text-white"
              aria-label="Copy email address"
            >
              {copied ? <FiCheck className="text-accent" /> : <FiCopy />}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <FiPhone className="h-4 w-4 text-neutral-500" aria-hidden="true" />
              <a href={LINKS.phoneHref} className="text-neutral-300 hover:text-white">
                {LINKS.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiMapPin className="h-4 w-4 text-neutral-500" aria-hidden="true" />
              <span className="text-neutral-300">{PROFILE.location}</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${LINKS.email}`} className="btn-primary">
              <FiMail aria-hidden="true" /> Email me
            </a>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <FiDownload aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="mt-auto border-t border-ink-700/70 pt-6 lg:mt-10">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              Elsewhere
            </p>
            <SocialLinks className="-ml-2.5" />
          </div>
        </Reveal>

        <Reveal delay={0.05} className="card p-6 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-white">Send a message</h3>
          <form className="mt-6 space-y-4" onSubmit={sendEmail} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm text-neutral-400">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  className="field"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={update("name")}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm text-neutral-400">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="field"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={update("email")}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-neutral-400">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                className="field resize-y"
                placeholder="Tell me about the role or project…"
                value={form.message}
                onChange={update("message")}
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full disabled:opacity-60" disabled={loading}>
              <FiSend aria-hidden="true" /> {loading ? "Sending…" : "Send message"}
            </button>
            <div aria-live="polite" className="min-h-[1.25rem] text-sm">
              {error && <p className="text-red-400">{error}</p>}
              {success && <p className="text-emerald-400">{success}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
