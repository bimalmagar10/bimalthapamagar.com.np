import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[930px] px-[15px] py-24">
      <h1 className="text-[40px] font-light tracking-[-0.03em]">
        <span className="font-bold">404</span> Page not found
      </h1>
      <p className="mt-3 text-[15px] text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-[15px] link"
      >
        ← Back to home
      </Link>
    </div>
  );
}
