"use client";

import { useMemo, useState } from "react";
import { searchEntries } from "@/lib/dictionary";
import { WordCard } from "@/components/WordCard";
import { SearchIcon, FilterIcon } from "@/components/icons";

interface HomeSearchProps {
  /** Headwords offered as clickable example searches. */
  examples: string[];
  /** Parts of speech available as filters. */
  partsOfSpeech: string[];
}

const RESULT_LIMIT = 60;

/**
 * The homepage search experience: a pill-shaped search field with an inline
 * part-of-speech filter, clickable example searches, and live search-as-you-type
 * results rendered below. Matching is diacritic- and case-insensitive (see
 * lib/normalize) so "jablko" finds "jabłkò" and "o" finds "ò".
 */
export function HomeSearch({ examples, partsOfSpeech }: HomeSearchProps) {
  const [query, setQuery] = useState("");
  const [pos, setPos] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const trimmed = query.trim();
  const active = trimmed.length > 0 || pos !== null;

  const results = useMemo(() => {
    if (!active) return [];
    return searchEntries(query, {
      partOfSpeech: pos ?? undefined,
      limit: RESULT_LIMIT,
    });
  }, [query, pos, active]);

  return (
    <div className="w-full">
      {/* Search field */}
      <div className="relative">
        <div className="flex items-center gap-2 rounded-full border border-hairline bg-background px-5 py-3.5 shadow-sm shadow-ink/[0.03] transition-colors focus-within:border-accent">
          <SearchIcon className="shrink-0 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj słowa..."
            aria-label="Szukaj słowa"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
          <button
            type="button"
            aria-label="Filtruj według części mowy"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((v) => !v)}
            className={`shrink-0 rounded-full p-1.5 transition-colors ${
              pos
                ? "bg-accent-soft text-accent"
                : "text-muted hover:bg-accent-soft hover:text-accent"
            }`}
          >
            <FilterIcon />
          </button>
        </div>

        {filterOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setFilterOpen(false)}
              aria-hidden
            />
            <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-hairline bg-background p-1.5 text-left shadow-lg shadow-ink/5">
              <p className="px-3 py-1.5 text-xs font-medium uppercase tracking-wide text-muted">
                Część mowy
              </p>
              <FilterOption
                label="Wszystkie"
                selected={pos === null}
                onClick={() => {
                  setPos(null);
                  setFilterOpen(false);
                }}
              />
              {partsOfSpeech.map((p) => (
                <FilterOption
                  key={p}
                  label={p}
                  selected={pos === p}
                  onClick={() => {
                    setPos(p);
                    setFilterOpen(false);
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Example searches */}
      {!active && examples.length > 0 && (
        <p className="mt-4 text-center text-sm text-muted">
          spróbuj:{" "}
          {examples.map((ex, i) => (
            <span key={ex}>
              {i > 0 && <span className="text-hairline"> lub </span>}
              <button
                type="button"
                onClick={() => setQuery(ex)}
                className="text-accent underline-offset-4 hover:underline"
              >
                {ex}
              </button>
            </span>
          ))}
        </p>
      )}

      {/* Active filter chip */}
      {pos && (
        <div className="mt-5 flex items-center justify-center gap-2 text-sm">
          <span className="text-muted">Filtr:</span>
          <button
            type="button"
            onClick={() => setPos(null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-accent"
          >
            {pos}
            <span aria-hidden>×</span>
          </button>
        </div>
      )}

      {/* Results */}
      {active && (
        <div className="mt-8 text-left">
          {results.length > 0 ? (
            <>
              <p className="mb-4 text-sm text-muted">
                {results.length === RESULT_LIMIT
                  ? `Pierwszych ${RESULT_LIMIT} wyników`
                  : `${results.length} ${plural(results.length)}`}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {results.map((entry) => (
                  <WordCard key={entry.id} entry={entry} />
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-hairline px-6 py-12 text-center">
              <p className="text-ink">
                Brak wyników dla{" "}
                <span className="font-medium">
                  „{trimmed || pos}”
                </span>
                .
              </p>
              <p className="mt-1 text-sm text-muted">
                Spróbuj innego słowa lub zmień filtr.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FilterOption({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
        selected
          ? "bg-accent-soft text-accent"
          : "text-ink hover:bg-accent-soft/60"
      }`}
    >
      <span className={label === "Wszystkie" ? "" : "italic"}>{label}</span>
      {selected && <span aria-hidden>✓</span>}
    </button>
  );
}

function plural(n: number): string {
  if (n === 1) return "wynik";
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "wyniki";
  return "wyników";
}
