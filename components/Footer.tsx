import { profile } from "@/data/site";

/** al-folio style footer bar (theme-coloured, small centred text). */
export default function Footer() {
  return (
    <footer className="mt-12 pb-[5.5rem] sm:pb-0 bg-[image:var(--footer-bg)] text-[0.8rem] font-medium text-[var(--footer-fg)]">
      <div className="mx-auto flex max-w-[930px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-[15px] py-[9px] text-center">
        <span>
          © Copyright {new Date().getFullYear()} {profile.name}. Design based
          on the{" "}
          <a
            href="https://github.com/alshedivat/al-folio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-2 hover:no-underline"
          >
            al-folio
          </a>{" "}
          theme.
        </span>
      </div>
    </footer>
  );
}
