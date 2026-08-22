"use client";

import Link from "next/link";
import { useFavorites } from "@/lib/favorites";
import { getEntriesBySlugs } from "@/lib/dictionary";
import { WordCard } from "@/components/WordCard";
import { HeartIcon } from "@/components/icons";

/**
 * "Moja lista" — the user's locally-saved words. Reads ids from localStorage and
 * resolves them against the dataset. Purely client-side (no accounts/sync yet).
 */
export default function FavoritesPage() {
  const { ids, ready, toggle } = useFavorites();
  const entries = getEntriesBySlugs(ids);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="font-serif text-4xl text-ink sm:text-5xl">Moja lista</h1>
      <p className="mt-2 text-muted">Słowa zapisane w tej przeglądarce.</p>

      {!ready ? null : entries.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-hairline px-6 py-16 text-center">
          <HeartIcon
            width={28}
            height={28}
            className="mx-auto text-muted/50"
          />
          <p className="mt-4 text-ink">Twoja lista jest pusta.</p>
          <p className="mt-1 text-sm text-muted">
            Dodawaj słowa ikoną serca na stronie słowa.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
          >
            Szukaj słów
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {entries.map((entry) => (
            <div key={entry.id} className="relative">
              <WordCard entry={entry} />
              <button
                type="button"
                onClick={() => toggle(entry.id)}
                aria-label={`Usuń ${entry.headword_csb} z listy`}
                title="Usuń z listy"
                className="absolute -right-2 -top-2 rounded-full border border-hairline bg-background p-1.5 text-accent shadow-sm shadow-ink/5 transition-colors hover:bg-accent-soft"
              >
                <HeartIcon filled width={16} height={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
