import Link from "next/link";

import { formatDueDateInput } from "@/app/tasks/date-utils";
import { prisma } from "@/lib/prisma";
import { CreateTaskForm } from "@/app/tasks/components/create-task-form";
import { TaskList } from "@/app/tasks/components/task-list";
import { TaskListControls } from "@/app/tasks/components/task-list-controls";
import { TaskStats } from "@/app/tasks/components/task-stats";
import {
  DEFAULT_TASK_FILTERS,
  compareTaskPriority,
  parseTaskFilters,
  type TaskSortOption,
} from "@/app/tasks/task-filters";

export const metadata = {
  title: "Tasks",
  description: "A simple task list powered by Prisma and PostgreSQL",
};

function compareTaskDueDate(
  left: Date | null,
  right: Date | null,
  direction: "asc" | "desc",
) {
  const leftValue = left ? left.getTime() : direction === "asc" ? Number.MAX_SAFE_INTEGER : 0;
  const rightValue = right ? right.getTime() : direction === "asc" ? Number.MAX_SAFE_INTEGER : 0;

  return direction === "asc" ? leftValue - rightValue : rightValue - leftValue;
}

function sortTasks(
  tasks: Awaited<ReturnType<typeof prisma.task.findMany>>,
  sort: TaskSortOption,
) {
  return [...tasks].sort((left, right) => {
    switch (sort) {
      case "priority-desc":
        return compareTaskPriority(left.priority, right.priority, "desc");
      case "priority-asc":
        return compareTaskPriority(left.priority, right.priority, "asc");
      case "due-date-asc":
        return compareTaskDueDate(left.dueDate, right.dueDate, "asc");
      case "due-date-desc":
        return compareTaskDueDate(left.dueDate, right.dueDate, "desc");
      case "created-desc":
        return right.createdAt.getTime() - left.createdAt.getTime();
    }
  });
}

type TasksPageProps = {
  searchParams?: Promise<{
    q?: string;
    sort?: string;
    priority?: string;
    show?: string;
  }>;
};

export default async function TasksPage({ searchParams }: TasksPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const filters = parseTaskFilters(resolvedSearchParams ?? {});
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [tasks, totalTaskCount, activeTaskCount, overdueTaskCount] =
    await prisma.$transaction([
      prisma.task.findMany({
        where: {
          ...(filters.q
            ? {
                title: {
                  contains: filters.q,
                  mode: "insensitive",
                },
              }
            : {}),
          ...(filters.priority !== "all" ? { priority: filters.priority } : {}),
          ...(filters.show === "active" ? { completed: false } : {}),
        },
      }),
      prisma.task.count(),
      prisma.task.count({
        where: {
          completed: false,
        },
      }),
      prisma.task.count({
        where: {
          completed: false,
          dueDate: {
            lt: startOfToday,
          },
        },
      }),
    ]);
  const sortedTasks = sortTasks(tasks, filters.sort);
  const todayValue = formatDueDateInput(new Date());
  const hasActiveFilters =
    filters.q !== DEFAULT_TASK_FILTERS.q ||
    filters.sort !== DEFAULT_TASK_FILTERS.sort ||
    filters.priority !== DEFAULT_TASK_FILTERS.priority ||
    filters.show !== DEFAULT_TASK_FILTERS.show;
  const taskCards = sortedTasks.map((task) => ({
    id: task.id,
    title: task.title,
    priority: task.priority,
    dueDateValue: formatDueDateInput(task.dueDate),
    dueDateLabel: task.dueDate ? task.dueDate.toLocaleDateString() : null,
    isOverdue:
      !task.completed &&
      Boolean(task.dueDate) &&
      formatDueDateInput(task.dueDate) < todayValue,
    completed: task.completed,
    createdAtLabel: task.createdAt.toLocaleString(),
  }));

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
              Prisma, including a priority and optional due date.
            </p>
          </div>

          <CreateTaskForm />
        </section>

        <TaskStats
          total={totalTaskCount}
          active={activeTaskCount}
          overdue={overdueTaskCount}
        />

        <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">All Tasks</h2>
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600">
              {taskCards.length} item{taskCards.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="mb-4">
            <TaskListControls
              key={`${filters.q}|${filters.sort}|${filters.priority}|${filters.show}`}
              filters={filters}
            />
          </div>

          <TaskList tasks={taskCards} hasActiveFilters={hasActiveFilters} />
        </section>
      </div>
    </main>
  );
}
