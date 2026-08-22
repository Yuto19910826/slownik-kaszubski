"use client";

import Link from "next/link";
import { useState } from "react";
import { useFavorites } from "@/lib/favorites";
import { HeartIcon, MenuIcon, SearchIcon } from "@/components/icons";

/**
 * Minimal top bar: serif wordmark on the left, a few inert-looking icon buttons
 * on the right (favourites with a live count, search, menu). Kept intentionally
 * uncluttered per the homepage design reference.
 */
export function Header() {
  const { count, ready } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-lg tracking-tight text-ink sm:text-xl"
        >
          Słownik Kaszubski
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/ulubione"
            aria-label="Moja lista słów"
            className="relative rounded-full p-2 text-ink transition-colors hover:bg-accent-soft hover:text-accent"
          >
            <HeartIcon filled={ready && count > 0} />
            {ready && count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold leading-none text-white">
                {count}
              </span>
            )}
          </Link>

          <Link
            href="/"
            aria-label="Szukaj"
            className="rounded-full p-2 text-ink transition-colors hover:bg-accent-soft hover:text-accent"
          >
            <SearchIcon />
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full p-2 text-ink transition-colors hover:bg-accent-soft hover:text-accent"
            >
              <MenuIcon />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                  aria-hidden
                />
                <div className="absolute right-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-xl border border-hairline bg-background py-1 shadow-lg shadow-ink/5">
                  <MenuLink href="/" onClick={() => setMenuOpen(false)}>
                    Strona główna
                  </MenuLink>
                  <MenuLink href="/ulubione" onClick={() => setMenuOpen(false)}>
                    Moja lista{ready && count > 0 ? ` (${count})` : ""}
                  </MenuLink>
                </div>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

function MenuLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-4 py-2.5 text-sm text-ink transition-colors hover:bg-accent-soft hover:text-accent"
    >
      {children}
    </Link>
  );
}
