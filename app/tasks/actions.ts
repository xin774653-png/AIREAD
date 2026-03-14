"use server";

import { revalidatePath } from "next/cache";

import { parseDueDateInput } from "@/app/tasks/date-utils";
import { isTaskPriority, type TaskPriority } from "@/app/tasks/task-priority";
import { prisma } from "@/lib/prisma";

const TASKS_PATH = "/tasks";

function normalizeTitle(title: string) {
  return title.trim().slice(0, 100);
}

type TaskDraft = {
  title: string;
  priority: TaskPriority;
  dueDate: string;
};

function normalizeTaskDraft(input: TaskDraft) {
  const title = normalizeTitle(input.title);

  if (!title || !isTaskPriority(input.priority)) {
    return null;
  }

  return {
    title,
    priority: input.priority,
    dueDate: parseDueDateInput(input.dueDate),
  };
}

export async function createTask(input: TaskDraft) {
  const normalizedTask = normalizeTaskDraft(input);

  if (!normalizedTask) {
    return;
  }

  await prisma.task.create({
    data: {
      title: normalizedTask.title,
      priority: normalizedTask.priority,
      dueDate: normalizedTask.dueDate,
    },
  });

  revalidatePath(TASKS_PATH);
}

export async function updateTask(id: number, input: TaskDraft) {
  if (!Number.isInteger(id)) {
    return;
  }

  const normalizedTask = normalizeTaskDraft(input);

  if (!normalizedTask) {
    return;
  }

  await prisma.task.update({
    where: { id },
    data: {
      title: normalizedTask.title,
      priority: normalizedTask.priority,
      dueDate: normalizedTask.dueDate,
    },
  });

  revalidatePath(TASKS_PATH);
}

export async function toggleTaskStatus(id: number, completed: boolean) {
  if (!Number.isInteger(id)) {
    return;
  }

  await prisma.task.update({
    where: { id },
    data: { completed },
  });

  revalidatePath(TASKS_PATH);
}

export async function deleteTask(id: number) {
  if (!Number.isInteger(id)) {
    return;
  }

  await prisma.task.delete({
    where: { id },
  });

  revalidatePath(TASKS_PATH);
}
