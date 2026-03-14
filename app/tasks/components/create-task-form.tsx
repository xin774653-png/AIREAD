"use client";

import { FormEvent, useState, useTransition } from "react";

import { createTask } from "@/app/tasks/actions";
import { TASK_PRIORITIES, getTaskPriorityLabel, type TaskPriority } from "@/app/tasks/task-priority";

export function CreateTaskForm() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [dueDate, setDueDate] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextTitle = title.trim();

    if (!nextTitle) {
      return;
    }

    startTransition(async () => {
      await createTask({
        title: nextTitle,
        priority,
        dueDate,
      });
      setTitle("");
      setPriority("MEDIUM");
      setDueDate("");
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center"
    >
      <input
        type="text"
        name="title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Write a task title"
        required
        maxLength={100}
        disabled={isPending}
        className="min-w-0 flex-1 rounded-full border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-100 lg:min-w-[18rem]"
      />
      <select
        name="priority"
        value={priority}
        onChange={(event) => setPriority(event.target.value as TaskPriority)}
        disabled={isPending}
        className="rounded-full border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-100"
      >
        {TASK_PRIORITIES.map((option) => (
          <option key={option} value={option}>
            {getTaskPriorityLabel(option)}
          </option>
        ))}
      </select>
      <input
        type="date"
        name="dueDate"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
        disabled={isPending}
        className="rounded-full border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900 disabled:cursor-not-allowed disabled:bg-zinc-100"
      />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
      >
        {isPending ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}
