"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getEntryBySlug, getEntriesBySlugs } from "@/lib/dictionary";
import type { Idiom } from "@/lib/types";
import { FavoriteButton } from "@/components/FavoriteButton";
import { WordCard } from "@/components/WordCard";
import { ArrowLeftIcon, LinkIcon, SpeakerIcon } from "@/components/icons";

/**
 * Word detail page, rendered entirely on the client from the bundled dataset
 * (looked up by the `?w=<id>` query param). This keeps the static export tiny —
 * one HTML shell instead of one prerendered file per 6k+ entries — while search
 * and navigation stay fully functional on any static host.
 */
export default function WordPage() {
  return (
    <Suspense fallback={<Shell />}>
      <WordDetail />
    </Suspense>
  );
}

function Shell({ children }: { children?: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeftIcon width={16} height={16} />
        Wróć do wyszukiwania
      </Link>
      {children}
    </main>
  );
}

function WordDetail() {
  const params = useSearchParams();
  const id = params.get("w") ?? "";
  const entry = id ? getEntryBySlug(id) : undefined;

  useEffect(() => {
    if (entry) {
      document.title = `${entry.headword_csb} (${entry.part_of_speech}) — Słownik Kaszubski`;
    }
  }, [entry]);

  if (!entry) {
    return (
      <Shell>
        <div className="mt-10 rounded-2xl border border-dashed border-hairline px-6 py-16 text-center">
          <p className="text-ink">Nie znaleziono słowa.</p>
          <p className="mt-1 text-sm text-muted">
            To hasło nie istnieje w słowniku.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
          >
            Wróć do wyszukiwania
          </Link>
        </div>
      </Shell>
    );
  }

  const related = entry.related_words
    ? getEntriesBySlugs(entry.related_words)
    : [];
  const primaryPl = entry.definition_pl ?? entry.translation_pl;
  const primaryCsb = entry.definition_csb ?? entry.translation_csb;
  const hasPronunciation = Boolean(entry.ipa_pl || entry.ipa_csb);

  return (
    <Shell>
      {/* Headword */}
      <header className="mt-6">
        <h1 className="font-serif text-5xl leading-tight text-ink sm:text-6xl">
          {entry.headword_csb}
        </h1>
        <p className="mt-2 text-lg italic text-muted">
          {entry.part_of_speech}
          {entry.headword_pl !== entry.headword_csb && (
            <span className="not-italic">
              {" "}
              · po polsku: <span className="text-ink">{entry.headword_pl}</span>
            </span>
          )}
        </p>
      </header>

      {/* Pronunciation */}
      {hasPronunciation && (
        <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {entry.ipa_pl && <Pronunciation lang="PL" ipa={entry.ipa_pl} />}
          {entry.ipa_csb && (
            <Pronunciation lang="CSB" ipa={entry.ipa_csb} accent />
          )}
        </section>
      )}

      <hr className="my-8 border-hairline" />

      {/* Tags */}
      {entry.tags && entry.tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Definition / translation block */}
      <section>
        <p className="text-xl font-semibold text-ink">{primaryPl}</p>
        <p className="mt-1.5 text-lg text-accent">{primaryCsb}</p>
        {(entry.example_pl || entry.example_csb) && (
          <div className="mt-4 space-y-1 border-l-2 border-hairline pl-4">
            {entry.example_pl && (
              <p className="italic text-muted">• {entry.example_pl}</p>
            )}
            {entry.example_csb && (
              <p className="italic text-accent/90">• {entry.example_csb}</p>
            )}
          </div>
        )}
      </section>

      {/* Idioms */}
      {entry.idioms && entry.idioms.length > 0 && (
        <section className="mt-8 space-y-3">
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted">
            Idiomy i wyrażenia
          </h2>
          {entry.idioms.map((idiom) => (
            <IdiomCard key={idiom.headword} idiom={idiom} />
          ))}
        </section>
      )}

      {/* Related words */}
      {related.length > 0 && (
        <section id="podobne" className="mt-10 scroll-mt-20">
          <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted">
            Podobne słowa
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {related.map((rel) => (
              <WordCard key={rel.id} entry={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Action row */}
      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
        <FavoriteButton entryId={entry.id} />
        {related.length > 0 && (
          <a
            href="#podobne"
            className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
          >
            <LinkIcon width={18} height={18} />
            Podobne słowa
          </a>
        )}
      </div>
    </Shell>
  );
}

function Pronunciation({
  lang,
  ipa,
  accent = false,
}: {
  lang: string;
  ipa: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-hairline px-4 py-3">
      <span
        className={`text-xs font-semibold ${accent ? "text-accent" : "text-muted"}`}
      >
        {lang}
      </span>
      <button
        type="button"
        disabled
        title="Wymowa audio — wkrótce"
        aria-label={`Odtwórz wymowę (${lang}) — niedostępne`}
        className="text-muted/70"
      >
        <SpeakerIcon width={18} height={18} />
      </button>
      <span
        className={`font-mono text-sm ${accent ? "text-accent" : "text-ink"}`}
      >
        /{ipa}/
      </span>
    </div>
  );
}

function IdiomCard({ idiom }: { idiom: Idiom }) {
  return (
    <div className="rounded-xl bg-accent-soft px-5 py-4">
      <p className="font-semibold text-ink">{idiom.headword}</p>
      <p className="mt-1 text-sm text-ink/80">{idiom.meaning_pl}</p>
      {idiom.meaning_csb && (
        <p className="text-sm text-accent">{idiom.meaning_csb}</p>
      )}
      {(idiom.example_pl || idiom.example_csb) && (
        <div className="mt-2 space-y-0.5">
          {idiom.example_pl && (
            <p className="text-sm italic text-muted">• {idiom.example_pl}</p>
          )}
          {idiom.example_csb && (
            <p className="text-sm italic text-accent/90">• {idiom.example_csb}</p>
          )}
        </div>
      )}
    </div>
  );
}
