import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";

import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact Muhammad Ibrahim Nizamani about software engineering roles, projects, and technical work.",
};

export default function ContactPage() {
  const socialLinks = [
    {
      label: "LinkedIn",
      href: siteConfig.links.linkedin,
      network: "linkedin",
      icon: <FaLinkedinIn aria-hidden="true" className="h-4 w-4" />,
    },
    {
      label: "GitHub",
      href: siteConfig.links.github,
      network: "github",
      icon: <FaGithub aria-hidden="true" className="h-4 w-4" />,
    },
    ...(siteConfig.links.upwork
      ? [
          {
            label: "Upwork",
            href: siteConfig.links.upwork,
            network: "upwork",
            icon: <SiUpwork aria-hidden="true" className="h-4 w-4" />,
          },
        ]
      : []),
  ];

  return (
    <main id="main-content" className="flex-1">
      <section className="hero-surface border-b border-(--border)">
        <div className="shell py-10 sm:py-16">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(1.875rem,8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.045em] sm:text-5xl">
            Let&apos;s talk about what you&apos;re building.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-(--muted-foreground)">
            For roles, projects, or technical conversations, send me a message.
          </p>
        </div>
      </section>

      <section>
        <div className="shell grid gap-4 py-8 sm:py-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-8">
          <aside className="panel rounded-xl p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Prefer email?</h2>
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="mt-2 inline-flex break-all text-sm font-medium text-(--accent) underline underline-offset-4 sm:text-base"
            >
              {siteConfig.links.email}
            </a>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-(--border) pt-4">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-social={link.network}
                  className="social-link min-h-9 text-sm font-medium"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animated-link text-sm font-medium"
                >
                  Resume <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </aside>

          <div className="panel rounded-xl p-5 sm:p-6">
            <h2 className="mb-5 text-xl font-semibold tracking-tight">Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
