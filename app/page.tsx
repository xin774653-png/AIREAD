import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 px-6 py-16 text-stone-50">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-12">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-300">
            Next.js + Prisma
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold tracking-tight">
            A small study project with a real database-backed page.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-stone-300">
            The app is set up with Next.js, TypeScript, Prisma, and PostgreSQL.
            You can open the tasks page to see server-side CRUD in action.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-stone-800 bg-stone-900 p-6">
            <h2 className="text-2xl font-semibold">What is ready</h2>
            <ul className="mt-4 space-y-3 text-stone-300">
              <li>Next.js App Router project</li>
              <li>Prisma connected to PostgreSQL</li>
              <li>Task CRUD backed by a real database</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-amber-500/30 bg-amber-400/10 p-6">
            <h2 className="text-2xl font-semibold text-amber-200">
              Try it now
            </h2>
            <p className="mt-4 text-stone-200">
              Open the task list page and inspect how data from Prisma is
              rendered on the server.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tasks"
                className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-200"
              >
                Open /tasks
              </Link>
              <a
                href="https://www.prisma.io/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-stone-700 px-5 py-3 text-sm font-semibold text-stone-100 transition hover:border-stone-500"
              >
                Prisma Docs
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
