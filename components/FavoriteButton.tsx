"use client";

import { useFavorites } from "@/lib/favorites";
import { HeartIcon } from "@/components/icons";

/**
 * Toggle an entry in the local "Moja lista" favourites (localStorage-backed).
 * Label reflects state; before hydration it renders the neutral "add" state to
 * avoid a mismatch.
 */
export function FavoriteButton({ entryId }: { entryId: string }) {
  const { isFavorite, toggle, ready } = useFavorites();
  const active = ready && isFavorite(entryId);

  return (
    <button
      type="button"
      onClick={() => toggle(entryId)}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-accent bg-accent-soft text-accent"
          : "border-hairline text-ink hover:border-accent/40 hover:text-accent"
      }`}
    >
      <HeartIcon filled={active} width={18} height={18} />
      {active ? "Na liście" : "Dodaj do listy"}
    </button>
  );
}
