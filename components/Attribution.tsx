/**
 * Data-source credit. The dictionary content is extracted from Polish Wiktionary
 * (Wikisłownik), which is licensed CC BY-SA — attribution + share-alike are a
 * condition of use, so this line must stay visible wherever entries are shown.
 */
export function Attribution() {
  return (
    <p className="text-xs leading-relaxed text-muted/70">
      Dane słownikowe pochodzą z{" "}
      <a
        href="https://pl.wiktionary.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-accent"
      >
        Wikisłownika
      </a>{" "}
      (pl.wiktionary.org) na licencji{" "}
      <a
        href="https://creativecommons.org/licenses/by-sa/4.0/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-accent"
      >
        CC BY-SA 4.0
      </a>
      .
    </p>
  );
}
