import Link from "next/link";

const videos = [
  {
    youtubeId: "6Icj1l5EmKw",
  },
  {
    youtubeId: "Q4LFT_1s13g",
  },
  {
    youtubeId: "GHXgzkK_5oA",
  },
  {
    youtubeId: "vEtDpWup4_A",
  },
  {
    youtubeId: "6qDF358rxtw",
  },
];

export default function CinemaPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-white">
      <section className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-block text-sm text-white/50 transition hover:text-white"
        >
          ← Back
        </Link>
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
            Cinema
          </p>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/60">
            A selection of videos from the gs. Allume ta serbe à canne et profite, bisou! 
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {videos.map((video) => (
            <article
            key={video.youtubeId}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
            >
            <div className="aspect-video">
                <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${video.youtubeId}`}
                title={video.youtubeId}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                />
            </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}