import Link from "next/link";
import { albums } from "@/data/gallery";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-white">
      <Link
        href="/"
        className="fixed left-6 top-6 z-50 rounded-full border border-white/10 bg-neutral-900 px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-neutral-800 hover:text-white"
      >
        ← Back
      </Link>

      <section className="mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center text-center">
        <h1 className="mb-16 text-5xl font-bold tracking-tight md:text-7xl">
          Gallery
        </h1>

        <div className="flex flex-wrap justify-center gap-12">
          {Object.entries(albums).map(([slug, album]) => (
            <Link
              key={slug}
              href={`/gallery/${slug}`}
              className="flex flex-col items-center gap-4 transition hover:scale-110"
            >
              <span className="text-8xl">{album.emoji}</span>
              <span className="text-sm font-medium text-white/60">
                {album.title}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}