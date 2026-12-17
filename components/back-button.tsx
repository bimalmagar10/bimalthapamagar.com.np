"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const withoutHash = (url: string) => url.split("#")[0];

/**
 * Returns to the page the visitor came from on this site. If they opened this
 * page directly (shared link, search result, refresh), goes to `fallback`.
 */
export function BackButton({ fallback = "/blogs" }: { fallback?: string }) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle "open in new tab" clicks.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    // The entry holds the URL the site was first loaded on; a different current
    // URL means the visitor has navigated within the site.
    const [entry] = performance.getEntriesByType("navigation");
    if (entry && withoutHash(entry.name) !== withoutHash(location.href)) {
      e.preventDefault();
      router.back();
    }
  };

  return (
    <Link
      href={fallback}
      onClick={handleClick}
      className="link group inline-flex items-center gap-1.5 py-1"
    >
      <ArrowLeft
        aria-hidden
        className="h-[1.1rem] w-[1.1rem] transition-transform group-hover:-translate-x-1"
      />
      Back
    </Link>
  );
}
