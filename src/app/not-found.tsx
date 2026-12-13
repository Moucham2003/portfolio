import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-32 sm:px-8">
      <h1 className="display text-[clamp(3rem,8vw,5.5rem)]">
        <span className="display-muted">This page</span> <em>doesn&apos;t exist.</em>
      </h1>
      <p className="mt-6 text-xl text-text-muted">The link may be old or mistyped.</p>
      <Link href="/" className="btn mt-10">
        Go to the home page
      </Link>
    </div>
  );
}
