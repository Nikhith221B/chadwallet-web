import Link from "next/link";
import { APP_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row sm:text-sm">
        <p>© {new Date().getFullYear()} ChadWallet</p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <a
            href={APP_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Website
          </a>
          <a
            href={APP_LINKS.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            X
          </a>
          <a href="#trending" className="transition hover:text-white">
            Trending
          </a>
        </div>
      </div>
    </footer>
  );
}
