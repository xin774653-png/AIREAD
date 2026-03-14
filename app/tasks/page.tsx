import Link from "next/link";
import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Tasks",
  description: "A simple task list powered by Prisma and PostgreSQL",
};

async function createTask(formData: FormData) {
  "use server";

  const title = formData.get("title");

  if (typeof title !== "string") {
    return;
  }

  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    return;
  }

  await prisma.task.create({
    data: {
      title: trimmedTitle,
    },
  });

  revalidatePath("/tasks");
}

async function toggleTaskStatus(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));
  const completed = formData.get("completed") === "true";

  if (!Number.isInteger(id)) {
    return;
  }

  await prisma.task.update({
    where: { id },
    data: { completed },
  });

  revalidatePath("/tasks");
}

async function deleteTask(formData: FormData) {
  "use server";

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id)) {
    return;
  }

  await prisma.task.delete({
    where: { id },
  });

  revalidatePath("/tasks");
}

export default async function TasksPage() {
  const tasks = await prisma.task.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              PostgreSQL CRUD Demo
            </p>
            <h1 className="text-4xl font-semibold tracking-tight">Tasks</h1>
            <p className="text-base text-zinc-600">
              This page reads and writes task data in PostgreSQL through Prisma.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:border-zinc-900 hover:text-zinc-900"
          >
            Back Home
          </Link>
        </div>

        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="mb-4 space-y-2">
            <h2 className="text-lg font-semibold">Create Task</h2>
            <p className="text-sm text-zinc-600">
              Submit the form below to insert a new row into PostgreSQL with
              Prisma.
            </p>
          </div>

          <form action={createTask} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              name="title"
              placeholder="Write a task title"
              required
              maxLength={100}
              className="min-w-0 flex-1 rounded-full border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900"
            />
            <button
              type="submit"
              className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Add Task
            </button>
          </form>
        </section>

        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">All Tasks</h2>
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600">
              {tasks.length} item{tasks.length === 1 ? "" : "s"}
            </span>
          </div>

          {tasks.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-6 text-sm text-zinc-500">
              No tasks yet. When you insert rows with Prisma, they will show up
              here.
            </p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex flex-col gap-4 rounded-2xl border border-zinc-200 px-4 py-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-base font-medium">{task.title}</p>
                    <p className="text-sm text-zinc-500">
                      Created at {task.createdAt.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        task.completed
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {task.completed ? "Done" : "Todo"}
                    </span>

                    <form action={toggleTaskStatus}>
                      <input type="hidden" name="id" value={task.id} />
                      <input
                        type="hidden"
                        name="completed"
                        value={task.completed ? "false" : "true"}
                      />
                      <button
                        type="submit"
                        className="rounded-full border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900"
                      >
                        {task.completed ? "Mark Todo" : "Mark Done"}
                      </button>
                    </form>

                    <form action={deleteTask}>
                      <input type="hidden" name="id" value={task.id} />
                      <button
                        type="submit"
                        className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
