/**
 * Data model for a bilingual (Polish ⇄ Kashubian) dictionary entry.
 *
 * The model is intentionally split into a small REQUIRED core (present on every
 * entry, sourceable for the MVP) and OPTIONAL extension fields that are rendered
 * conditionally when present. New languages can be added later by introducing
 * `headword_<lang>` / `translation_<lang>` / `ipa_<lang>` fields without
 * reshaping existing data — nothing here hardcodes a two-language assumption.
 */

/** ISO-ish language codes used across the app. Extend this union to add languages. */
export type LangCode = "pl" | "csb";

/** An idiom / fixed expression attached to an entry. */
export interface Idiom {
  headword: string;
  meaning_pl: string;
  /** Kashubian equivalent — rendered in the accent colour. Optional. */
  meaning_csb?: string;
  example_pl?: string;
  example_csb?: string;
}

/** A single dictionary entry. */
export interface DictionaryEntry {
  /** Unique, URL-safe slug. Also used as the route param for /slowo/:id. */
  id: string;

  // --- Required core (MVP) ---
  headword_csb: string;
  headword_pl: string;
  part_of_speech: string;
  translation_pl: string;
  translation_csb: string;

  // --- Optional extensions (rendered only when present) ---
  ipa_pl?: string;
  ipa_csb?: string;
  definition_pl?: string;
  definition_csb?: string;
  example_pl?: string;
  example_csb?: string;
  /** Flexible tag system (dialect region, frequency, register, …). */
  tags?: string[];
  idioms?: Idiom[];
  /** Slugs (ids) of related entries. */
  related_words?: string[];
}
