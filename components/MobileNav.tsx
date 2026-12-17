"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, FileText, Home, PenLine, type LucideIcon } from "lucide-react";
import { cn, isActivePath } from "@/lib/utils";
import { navLinks } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  "/": Home,
  "/publications": BookOpen,
  "/blogs": PenLine,
};

/** Floating page menu at the bottom of the screen; phones only. */
export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Pages"
      className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center sm:hidden"
    >
      <div className="pointer-events-auto flex gap-1 rounded-2xl border border-border bg-background/90 p-1 shadow-lg backdrop-blur-xl">
        {navLinks.map(({ href, label }) => {
          const Icon = icons[href] ?? FileText;
          const active = isActivePath(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-w-[78px] flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[0.7rem] font-medium text-foreground",
                active &&
                  "bg-[image:var(--footer-bg)] text-[var(--footer-fg)]",
              )}
            >
              <Icon aria-hidden className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
