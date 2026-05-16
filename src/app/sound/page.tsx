import Link from "next/link";

const sets = [
  {
    title: "SoundCloud Set 1",
    url: "https://soundcloud.com/lpvdj/lpv-rso-berlin-vertx-february?si=88aed795ec1347f5b417cbcb124166f3&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
  },
];

export default function SoundPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-white">
      <Link
        href="/"
        className="fixed left-6 top-6 z-50 rounded-full border border-white/10 bg-neutral-900 px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-neutral-800 hover:text-white"
      >
        ← Back
      </Link>

      <section className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
            Gori Club
          </p>
        </div>

        <div className="space-y-8">
          {sets.map((set) => (
            <article
              key={set.url}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <h2 className="mb-4 text-xl font-semibold">{set.title}</h2>

              <iframe
                width="100%"
                height="166"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
                  set.url
                )}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true`}
              />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}