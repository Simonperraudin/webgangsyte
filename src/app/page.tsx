export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Hi, I’m Simon 👋
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          I build clean, modern web experiences and enjoy working on
          technical and creative projects.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="/projects"
            className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 transition"
          >
            View projects
          </a>

          <a
            href="/contact"
            className="rounded-lg border px-6 py-3 hover:bg-gray-100 transition"
          >
            Contact me
          </a>
        </div>
      </section>
    </main>
  );
}