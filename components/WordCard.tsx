import Link from "next/link";
import type { DictionaryEntry } from "@/lib/types";

/**
 * Compact search-result / list card: Kashubian headword (accent), part of speech,
 * and the Polish translation. Links to the word detail page.
 */
export function WordCard({ entry }: { entry: DictionaryEntry }) {
  return (
    <Link
      href={{ pathname: "/slowo", query: { w: entry.id } }}
      className="group flex flex-col gap-1 rounded-xl border border-hairline bg-background p-4 transition-colors hover:border-accent/40 hover:bg-accent-soft/40"
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-serif text-xl text-accent group-hover:text-accent-strong">
          {entry.headword_csb}
        </span>
        <span className="shrink-0 text-xs italic text-muted">
          {entry.part_of_speech}
        </span>
      </div>
      <span className="text-sm text-muted">
        <span className="text-ink">{entry.headword_pl}</span>
        {entry.translation_pl && entry.translation_pl !== entry.headword_pl && (
          <> · {entry.translation_pl}</>
        )}
      </span>
    </Link>
  );
}
