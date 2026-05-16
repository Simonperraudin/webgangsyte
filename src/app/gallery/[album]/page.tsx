"use client";

import Link from "next/link";
import { use, useState } from "react";
import { albums } from "@/data/gallery";

export default function AlbumPage({
  params,
}: {
  params: Promise<{ album: string }>;
}) {
  const { album: albumSlug } = use(params);
  const album = albums[albumSlug as keyof typeof albums];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  if (!album) {
    return (
      <main className="min-h-screen bg-neutral-950 p-10 text-white">
        Album not found
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-white">
      <Link
        href="/gallery"
        className="fixed left-6 top-6 z-50 rounded-full border border-white/10 bg-neutral-900 px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-neutral-800 hover:text-white"
      >
        ← Albums
      </Link>

      <section className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
            {album.emoji} Gallery
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            {album.title}
          </h1>
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {album.images.map((src) => (
            <div
            key={src}
            className="mb-6 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
            onClick={() => setSelectedImage(src)}
            >
            <img
                src={src}
                alt=""
                className="block w-full transition duration-500 hover:scale-[1.02]"
            />
            </div>
        ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt=""
            className="max-h-full max-w-full rounded-xl"
          />
        </div>
      )}
    </main>
  );
}