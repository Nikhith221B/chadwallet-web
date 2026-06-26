import Link from "next/link";
import { APP_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} ChadWallet. Built for Solana degens.</p>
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
            X / Twitter
          </a>
          <a href="#trending" className="transition hover:text-white">
            Trending
          </a>
        </div>
      </div>
    </footer>
  );
}
