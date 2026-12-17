"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { navLinks, profile } from "@/data/site";

/** al-folio style navbar: fixed, name on the left (hidden on the about page), lowercase links on the right. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-border bg-background/95">
      <div className="mx-auto flex min-h-[56px] max-w-[930px] flex-wrap items-center px-[15px]">
        {pathname !== "/" && (
          <Link
            href="/"
            className="text-[1.25rem] text-foreground"
          >
            <span className="font-bold">{profile.firstName}</span>{" "}
            {profile.lastName}
          </Link>
        )}

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="ml-auto flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] sm:hidden"
        >
          <span className="h-[2px] w-[22px] bg-foreground" />
          <span className="h-[2px] w-[22px] bg-foreground" />
          <span className="h-[2px] w-[22px] bg-foreground" />
        </button>

        <nav
          className={cn(
            "w-full items-center pb-3 sm:ml-auto sm:flex sm:w-auto sm:pb-0",
            open ? "block" : "hidden",
          )}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="link-quiet block px-0 py-2 text-[1rem] sm:px-2"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle className="size-9 text-foreground hover:bg-[var(--brand)] hover:text-[var(--brand-foreground)] sm:ml-1" />
        </nav>
      </div>
    </header>
  );
}
