"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { isActivePath } from "@/lib/utils";
import { navLinks, profile } from "@/data/site";

/**
 * al-folio style navbar: fixed, name on the left (hidden on the about page),
 * lowercase links on the right. On phones the links move to MobileNav.
 */
export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-border bg-background/95">
      <div className="mx-auto flex min-h-[56px] max-w-[930px] items-center px-[15px]">
        {pathname !== "/" && (
          <Link
            href="/"
            className="text-[1.25rem] text-foreground"
          >
            <span className="font-bold">{profile.firstName}</span>{" "}
            {profile.lastName}
          </Link>
        )}

        <nav aria-label="Main" className="ml-auto hidden items-center sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                isActivePath(pathname, link.href) ? "page" : undefined
              }
              className="link-quiet block px-2 py-2 text-[1rem]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle className="ml-auto size-9 text-foreground hover:bg-[var(--brand)] hover:text-[var(--brand-foreground)] sm:ml-1" />
      </div>
    </header>
  );
}
