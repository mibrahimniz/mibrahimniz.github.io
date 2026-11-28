import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  const socialLinks = [
    {
      label: "GitHub",
      href: siteConfig.links.github,
      network: "github",
      icon: <FaGithub aria-hidden="true" className="h-4 w-4" />,
    },
    {
      label: "LinkedIn",
      href: siteConfig.links.linkedin,
      network: "linkedin",
      icon: <FaLinkedinIn aria-hidden="true" className="h-4 w-4" />,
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
    <footer className="border-t border-(--border)">
      <div className="shell flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-(--muted-foreground)">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <nav aria-label="Professional links">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-social={link.network}
                  className="social-link min-h-9 text-xs font-medium"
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
                  className="inline-flex min-h-9 items-center text-xs font-medium text-(--muted-foreground) hover:text-(--accent)"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
