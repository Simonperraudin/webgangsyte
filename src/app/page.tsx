import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-100 px-6">
      <section className="flex gap-12 text-7xl">
        <Link href="/" className="transition hover:scale-110">
          🏠
        </Link>

        <Link href="/gallery" className="transition hover:scale-110">
          🖼️
        </Link>

        <Link href="/cinema" className="transition hover:scale-110">
          🎬
        </Link>

        <Link href="/sound" className="transition hover:scale-110">
          🔊
        </Link>
      </section>

      <div className="fixed bottom-6 right-6 flex gap-5 text-3xl">
        <a
          href="https://instagram.com/les_gori"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:scale-110"
        >
          📸
        </a>

        <a
          href="https://youtube.com/@les_gori"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:scale-110"
        >
          ▶️
        </a>
      </div>

    </main>
  );
}
