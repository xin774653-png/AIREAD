"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useState,
} from "react";

import {
  TASK_SORT_OPTIONS,
  getTaskSortLabel,
  type TaskFilterState,
  type TaskSortOption,
} from "@/app/tasks/task-filters";
import { TASK_PRIORITIES, getTaskPriorityLabel, type TaskPriority } from "@/app/tasks/task-priority";

type TaskListControlsProps = {
  filters: TaskFilterState;
};

export function TaskListControls({ filters }: TaskListControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(filters.q);
  const deferredQuery = useDeferredValue(query);

  function updateSearchParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());

    if (!Object.prototype.hasOwnProperty.call(updates, "q")) {
      const liveQuery = query.trim();

      if (liveQuery) {
        params.set("q", liveQuery);
      } else {
        params.delete("q");
      }
    }

    for (const [key, value] of Object.entries(updates)) {
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    const nextSearch = params.toString();

    router.replace(nextSearch ? `${pathname}?${nextSearch}` : pathname);
  }

  const syncQueryToUrl = useEffectEvent((nextQuery: string) => {
    updateSearchParams({
      q: nextQuery || null,
    });
  });

  useEffect(() => {
    const nextQuery = deferredQuery.trim();

    if (nextQuery === filters.q) {
      return;
    }

    const timer = window.setTimeout(() => {
      syncQueryToUrl(nextQuery);
    }, 250);

    return () => window.clearTimeout(timer);
  }, [deferredQuery, filters.q]);

  function handleSortChange(sort: TaskSortOption) {
    updateSearchParams({
      sort: sort === "created-desc" ? null : sort,
    });
  }

  function handlePriorityChange(priority: TaskPriority | "all") {
    updateSearchParams({
      priority: priority === "all" ? null : priority,
    });
  }

  function handleActiveToggle(checked: boolean) {
    updateSearchParams({
      show: checked ? "active" : null,
    });
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-2 lg:min-w-[16rem] lg:max-w-sm">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tasks"
            maxLength={100}
            className="min-w-0 flex-1 rounded-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900"
          />
        </div>

        <label className="flex shrink-0 items-center gap-2 text-sm text-zinc-600">
          <span className="font-medium whitespace-nowrap">Sort</span>
          <select
            value={filters.sort}
            onChange={(event) => handleSortChange(event.target.value as TaskSortOption)}
            className="min-w-0 rounded-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900"
          >
            {TASK_SORT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {getTaskSortLabel(option)}
              </option>
            ))}
          </select>
        </label>

        <label className="flex shrink-0 items-center gap-2 text-sm text-zinc-600">
          <span className="font-medium whitespace-nowrap">Priority</span>
          <select
            value={filters.priority}
            onChange={(event) =>
              handlePriorityChange(event.target.value as TaskPriority | "all")
            }
            className="min-w-0 rounded-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-900"
          >
            <option value="all">All priorities</option>
            {TASK_PRIORITIES.map((option) => (
              <option key={option} value={option}>
                {getTaskPriorityLabel(option)}
              </option>
            ))}
          </select>
        </label>

        <label className="flex shrink-0 items-center gap-2 text-sm text-zinc-700">
          <input
            type="checkbox"
            checked={filters.show === "active"}
            onChange={(event) => handleActiveToggle(event.target.checked)}
            className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900"
          />
          <span className="font-medium whitespace-nowrap">Active only</span>
        </label>

        <div className="flex shrink-0 items-center gap-2 text-sm text-zinc-700">
          {(filters.q ||
            filters.sort !== "created-desc" ||
            filters.priority !== "all" ||
            filters.show !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                updateSearchParams({
                  q: null,
                  sort: null,
                  priority: null,
                  show: null,
                });
              }}
              className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900"
            >
              Reset
            </button>
          )}
        </div>
    </div>
  );
}
