import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#12131A] px-5 py-20 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
        404 · Page Not Found
      </span>
      <h1 className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl">
        This Page Could Not Be Located
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9A9A9A]">
        The requested engagement dossier, article, or resource may have moved. Return to the homepage or explore the portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="btn-academy-primary px-6 py-3.5 text-xs uppercase tracking-[0.12em]"
        >
          Return Home
        </Link>
        <Link
          href="/portfolio"
          className="btn-academy-outline px-6 py-3.5 text-xs uppercase tracking-[0.12em]"
        >
          Explore Portfolio
        </Link>
      </div>
    </div>
  );
}
