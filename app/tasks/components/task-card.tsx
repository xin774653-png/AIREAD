"use client";

import { useState, useTransition } from "react";

import { deleteTask, toggleTaskStatus, updateTask } from "@/app/tasks/actions";
import { TASK_PRIORITIES, getTaskPriorityLabel, type TaskPriority } from "@/app/tasks/task-priority";

export type TaskCardData = {
  id: number;
  title: string;
  priority: TaskPriority;
  dueDateLabel: string | null;
  dueDateValue: string;
  isOverdue: boolean;
  completed: boolean;
  createdAtLabel: string;
};

type TaskCardProps = {
  task: TaskCardData;
};

export function TaskCard({ task }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);
  const [draftDueDate, setDraftDueDate] = useState(task.dueDateValue);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    const nextTitle = draftTitle.trim();

    if (
      !nextTitle ||
      (nextTitle === task.title &&
        draftPriority === task.priority &&
        draftDueDate === task.dueDateValue)
    ) {
      setDraftTitle(task.title);
      setDraftPriority(task.priority);
      setDraftDueDate(task.dueDateValue);
      setIsEditing(false);
      return;
    }

    startTransition(async () => {
      await updateTask(task.id, {
        title: nextTitle,
        priority: draftPriority,
        dueDate: draftDueDate,
      });
      setIsEditing(false);
    });
  }

  function handleToggle() {
    startTransition(async () => {
      await toggleTaskStatus(task.id, !task.completed);
    });
  }

  function handleDelete() {
    startTransition(async () => {
      await deleteTask(task.id);
    });
  }

  function handleCancel() {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setDraftDueDate(task.dueDateValue);
    setIsEditing(false);
  }

  return (
    <li
      className={`flex flex-col gap-4 rounded-2xl border px-4 py-4 sm:flex-row sm:items-start sm:justify-between ${
        task.isOverdue
          ? "border-rose-300 bg-rose-50/60"
          : "border-zinc-200"
      }`}
    >
      <div className="flex-1 space-y-3">
        {isEditing ? (
          <div className="flex flex-col gap-3">
            <input
              type="text"
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              maxLength={100}
              disabled={isPending}
              className="min-w-0 flex-1 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-100"
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <select
                value={draftPriority}
                onChange={(event) => setDraftPriority(event.target.value as TaskPriority)}
                disabled={isPending}
                className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-100"
              >
                {TASK_PRIORITIES.map((option) => (
                  <option key={option} value={option}>
                    {getTaskPriorityLabel(option)}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={draftDueDate}
                onChange={(event) => setDraftDueDate(event.target.value)}
                disabled={isPending}
                className="rounded-full border border-zinc-300 px-4 py-2 text-sm outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-100"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={isPending}
                className="rounded-full bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
              >
                {isPending ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isPending}
                className="rounded-full border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900 disabled:cursor-not-allowed disabled:border-zinc-200 disabled:text-zinc-400"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base font-medium">{task.title}</p>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              disabled={isPending}
              className="w-fit rounded-full border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900 disabled:cursor-not-allowed disabled:border-zinc-200 disabled:text-zinc-400"
            >
              Edit
            </button>
          </div>
        )}

        <div
          className={`flex flex-wrap items-center gap-3 text-sm ${
            task.isOverdue ? "text-rose-700" : "text-zinc-500"
          }`}
        >
          <p>Created at {task.createdAtLabel}</p>
          {task.dueDateLabel ? (
            <p>Due {task.dueDateLabel}</p>
          ) : (
            <p className={task.isOverdue ? "text-rose-700" : "text-zinc-500"}>
              No due date
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {task.isOverdue ? (
          <span className="rounded-full bg-rose-200 px-3 py-1 text-xs font-semibold text-rose-800">
            Overdue
          </span>
        ) : null}
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            task.priority === "HIGH"
              ? "bg-rose-100 text-rose-700"
              : task.priority === "MEDIUM"
                ? "bg-sky-100 text-sky-700"
                : "bg-stone-100 text-stone-700"
          }`}
        >
          {getTaskPriorityLabel(task.priority)}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            task.completed
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {task.completed ? "Done" : "Todo"}
        </span>

        <button
          type="button"
          onClick={handleToggle}
          disabled={isPending}
          className="rounded-full border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900 disabled:cursor-not-allowed disabled:border-zinc-200 disabled:text-zinc-400"
        >
          {isPending ? "Working..." : task.completed ? "Mark Todo" : "Mark Done"}
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isPending}
          className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-500 hover:text-red-700 disabled:cursor-not-allowed disabled:border-red-100 disabled:text-red-300"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
