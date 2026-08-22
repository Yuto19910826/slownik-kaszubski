import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
        Nie znaleziono słowa
      </h1>
      <p className="mt-4 max-w-sm text-muted">
        Tego hasła nie ma w słowniku — być może zostało zapisane inaczej albo
        jeszcze go nie dodaliśmy.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
      >
        Wróć do wyszukiwania
      </Link>
    </main>
  );
}
