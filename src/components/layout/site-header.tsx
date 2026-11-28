"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-(--border) bg-(--background)/95 backdrop-blur-lg">
      <div className="shell">
        <div className="flex min-h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-3"
            aria-label="Go to home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--accent) text-xs font-bold tracking-[-0.04em] text-(--background)">
              MI
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold tracking-[-0.02em] text-(--foreground) group-hover:text-(--accent)">
                Muhammad Ibrahim Nizamani
              </span>
              <span className="mt-0.5 truncate text-xs text-(--muted-foreground)">
                Senior Full Stack Engineer
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-5 lg:flex">
            <nav aria-label="Main navigation" className="flex items-center gap-1">
              {siteConfig.navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-md px-2.5 py-2 text-sm font-medium ${
                      isActive
                        ? "text-(--accent)"
                        : "text-(--muted-foreground) hover:text-(--foreground)"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary px-3 py-2 text-xs"
            >
              Resume
            </a>
            <ThemeToggle />
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-(--border) bg-(--surface) text-(--muted-foreground) hover:border-(--border-strong) hover:text-(--foreground)"
            >
              {mobileMenuOpen ? (
                <HiOutlineX aria-hidden="true" className="h-5 w-5" />
              ) : (
                <HiOutlineMenu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          className={`overflow-hidden transition-all duration-200 lg:hidden ${
            mobileMenuOpen ? "max-h-80 pb-4" : "max-h-0"
          }`}
        >
          <nav aria-label="Mobile navigation" className="border-t border-(--border) pt-3">
            <div className="grid gap-1">
              {siteConfig.navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium ${
                      isActive
                        ? "bg-(--surface-soft) text-(--accent)"
                        : "text-(--muted-foreground) hover:bg-(--surface) hover:text-(--foreground)"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-link mt-3 px-3 py-2 text-sm font-medium"
            >
              View resume <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
