import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Finder-style photo albums 👋
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Browse photographers like folders, open projects, and view galleries —
          just like Finder.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/albums"
            className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 transition"
          >
            Open Albums
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border px-6 py-3 hover:bg-gray-100 transition"
          >
            Contact
          </Link>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Tip: try <span className="font-medium">Albums → Mateo → Spring 2022</span>
        </p>
      </section>
    </main>
  );
}