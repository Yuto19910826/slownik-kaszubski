import rawEntries from "@/data/dictionary.json";
import type { DictionaryEntry } from "@/lib/types";
import { normalize } from "@/lib/normalize";

/**
 * Central data-access layer for the dictionary.
 *
 * The whole dataset currently lives in a single static JSON file. Swapping in a
 * real dataset later (a larger JSON file, or a DB query) means changing only the
 * import / body of `getAllEntries()` — every consumer goes through the functions
 * below, so nothing else needs to change.
 *
 * NOTE: the shipped entries are SAMPLE / PLACEHOLDER data used to build and test
 * the UI end-to-end. Real Polish–Kashubian data will be sourced separately.
 */
const entries = rawEntries as DictionaryEntry[];

export function getAllEntries(): DictionaryEntry[] {
  return entries;
}

export function getEntryBySlug(slug: string): DictionaryEntry | undefined {
  return entries.find((entry) => entry.id === slug);
}

export function getEntriesBySlugs(slugs: string[]): DictionaryEntry[] {
  return slugs
    .map((slug) => getEntryBySlug(slug))
    .filter((entry): entry is DictionaryEntry => entry !== undefined);
}

/** Distinct parts of speech present in the dataset (for the filter UI). */
export function getPartsOfSpeech(): string[] {
  return Array.from(new Set(entries.map((e) => e.part_of_speech))).sort((a, b) =>
    a.localeCompare(b, "pl"),
  );
}

/** The fields we match a query against, most-important first. */
function searchableFields(entry: DictionaryEntry): string[] {
  return [
    entry.headword_csb,
    entry.headword_pl,
    entry.translation_csb,
    entry.translation_pl,
  ];
}

export interface SearchOptions {
  /** Restrict results to a single part of speech. */
  partOfSpeech?: string;
  /** Cap the number of returned results. */
  limit?: number;
}

/**
 * Diacritic-insensitive, case-insensitive search over headwords and translations.
 * Results are ranked: exact match → prefix match → word-boundary match →
 * substring match, then alphabetically by Kashubian headword.
 */
export function searchEntries(
  query: string,
  options: SearchOptions = {},
): DictionaryEntry[] {
  const { partOfSpeech, limit } = options;
  const q = normalize(query);

  const pool = partOfSpeech
    ? entries.filter((e) => e.part_of_speech === partOfSpeech)
    : entries;

  if (!q) {
    // Empty query: return the (optionally filtered) list alphabetically.
    const sorted = [...pool].sort((a, b) =>
      a.headword_csb.localeCompare(b.headword_csb, "pl"),
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }

  const scored: { entry: DictionaryEntry; score: number }[] = [];

  for (const entry of pool) {
    let best = Infinity;
    for (const field of searchableFields(entry)) {
      const f = normalize(field);
      if (f === q) best = Math.min(best, 0);
      else if (f.startsWith(q)) best = Math.min(best, 1);
      else if (f.includes(` ${q}`)) best = Math.min(best, 2);
      else if (f.includes(q)) best = Math.min(best, 3);
    }
    if (best !== Infinity) scored.push({ entry, score: best });
  }

  scored.sort(
    (a, b) =>
      a.score - b.score ||
      a.entry.headword_csb.localeCompare(b.entry.headword_csb, "pl"),
  );

  const result = scored.map((s) => s.entry);
  return limit ? result.slice(0, limit) : result;
}
