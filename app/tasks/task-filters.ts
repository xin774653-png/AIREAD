import { isTaskPriority, type TaskPriority } from "@/app/tasks/task-priority";

export const TASK_SORT_OPTIONS = [
  "created-desc",
  "priority-desc",
  "priority-asc",
  "due-date-asc",
  "due-date-desc",
] as const;

export type TaskSortOption = (typeof TASK_SORT_OPTIONS)[number];

export type TaskVisibilityFilter = "all" | "active";

export type TaskFilterState = {
  q: string;
  sort: TaskSortOption;
  priority: TaskPriority | "all";
  show: TaskVisibilityFilter;
};

export const DEFAULT_TASK_FILTERS: TaskFilterState = {
  q: "",
  sort: "created-desc",
  priority: "all",
  show: "all",
};

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
};

export function parseTaskFilters(input: {
  q?: string;
  sort?: string;
  priority?: string;
  show?: string;
}): TaskFilterState {
  const q = (input.q ?? "").trim().slice(0, 100);
  const sort = TASK_SORT_OPTIONS.includes(input.sort as TaskSortOption)
    ? (input.sort as TaskSortOption)
    : DEFAULT_TASK_FILTERS.sort;

  const priority =
    input.priority === "all"
      ? "all"
      : isTaskPriority(input.priority ?? "")
        ? input.priority
        : DEFAULT_TASK_FILTERS.priority;

  const show = input.show === "active" ? "active" : DEFAULT_TASK_FILTERS.show;

  return {
    q,
    sort,
    priority,
    show,
  };
}

export function getTaskSortLabel(sort: TaskSortOption) {
  switch (sort) {
    case "created-desc":
      return "Newest first";
    case "priority-desc":
      return "Priority: High to Low";
    case "priority-asc":
      return "Priority: Low to High";
    case "due-date-asc":
      return "Due date: Soonest";
    case "due-date-desc":
      return "Due date: Latest";
  }
}

export function compareTaskPriority(
  left: TaskPriority,
  right: TaskPriority,
  direction: "asc" | "desc",
) {
  const delta = PRIORITY_WEIGHT[left] - PRIORITY_WEIGHT[right];
  return direction === "asc" ? delta : -delta;
}
