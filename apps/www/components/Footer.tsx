import { ExternalLinkIcon } from "@radix-ui/react-icons";
import Link from "next/link";

import { BrandLockup, SGD_URL } from "@/components/brand/BrandLockup";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/docs", label: "Get started" },
      { href: "/docs/cli", label: "CLI" },
      { href: "/docs/components", label: "Components" },
      { href: "/docs/forms", label: "Forms" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/docs/handbook", label: "Handbook" },
      { href: "/docs/rules", label: "Rules" },
      { href: "/docs/foundations", label: "Foundations" },
      { href: "/docs/utils", label: "Utils" },
    ],
  },
  {
    title: "Agents",
    links: [
      { href: "/docs#agent-harness", label: "Harness" },
      { href: "/docs#own-files", label: "Files" },
      { href: "/docs#gdp-ts", label: "gdp-ts" },
      { href: "/llms.txt", label: "llms.txt" },
    ],
  },
  {
    title: "Somos Gente Digital",
    links: [
      {
        href: SGD_URL,
        label: "Website",
        external: true,
      },
      {
        href: "https://github.com/somosgented/aura-design-system",
        label: "GitHub",
        external: true,
      },
      {
        href: "https://design-md.auradesignsystem.com/",
        label: "Flavors",
        external: true,
      },
    ],
  },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="home-footer">
      <div className="home-column">
        <div className="home-footer-grid">
          <div className="home-footer-cell flex flex-col justify-between gap-1.5 p-2">
            <div className="flex flex-col gap-1">
              <BrandLockup href="/" tone="on-dark" className="home-footer-brand" />
              <p className="home-footer-muted text-sm leading-relaxed">
                The design system of Somos Gente Digital. Shared tokens,
                accessible components, and written rules for people and coding
                agents.
              </p>
            </div>
            <div className="flex flex-col gap-0.5 text-sm">
              <span className="home-footer-muted text-xs">
                <Link href="/docs/quick-start" className="home-footer-link">
                  Quick start
                </Link>
                {" · "}
                <Link href="/docs/rules" className="home-footer-link">
                  Rules
                </Link>
                {" · "}
                <Link href="/llms.txt" className="home-footer-link">
                  llms.txt
                </Link>
              </span>
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.title} className="home-footer-cell p-2">
              <h4 className="home-footer-heading mb-1">{column.title}</h4>
              <ul className="flex flex-col gap-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="home-footer-link inline-flex items-center gap-0.5 text-sm"
                    >
                      {link.label}
                      {"external" in link && link.external ? (
                        <>
                          <ExternalLinkIcon className="icon" aria-hidden />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="home-footer-wordmark-wrap" aria-hidden="true">
          <p className="home-wordmark">Aura Design System.</p>
        </div>
        <div className="home-footer-bottom">
          <span>
            © {year} Somos Gente Digital · Aura Design System
          </span>
          <span>Creado por agentes, cuidado por humanos.</span>
        </div>
      </div>
    </footer>
  );
}
