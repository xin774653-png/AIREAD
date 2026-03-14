import { TaskCard, type TaskCardData } from "@/app/tasks/components/task-card";

type TaskListProps = {
  tasks: TaskCardData[];
  hasActiveFilters?: boolean;
};

export function TaskList({ tasks, hasActiveFilters = false }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-6 text-sm text-zinc-500">
        {hasActiveFilters
          ? "No tasks match the current filters."
          : "No tasks yet. When you insert rows with Prisma, they will show up here."}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </ul>
  );
}
