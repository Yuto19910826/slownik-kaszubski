import { HomeSearch } from "@/components/HomeSearch";
import { getAllEntries, getPartsOfSpeech } from "@/lib/dictionary";

export default function Home() {
  const wordCount = Math.floor(getAllEntries().length / 100) * 100;
  const partsOfSpeech = getPartsOfSpeech();

  return (
    <main className="flex flex-1 flex-col items-center px-5 sm:px-8">
      <section className="w-full max-w-2xl pb-24 pt-16 text-center sm:pt-24">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted">
          Słownik
        </p>
        <h1 className="mt-3 font-serif text-6xl leading-none text-ink sm:text-7xl">
          Kaszëbsczi
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base text-muted">
          Słownik polsko-kaszubski. Ponad {wordCount} słów i wyrażeń w języku
          kaszubskim.
        </p>

        <div className="mt-10">
          <HomeSearch
            examples={["jabłko", "gwiazda"]}
            partsOfSpeech={partsOfSpeech}
          />
        </div>
      </section>
    </main>
  );
}
