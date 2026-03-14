function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function parseDueDateInput(value: string) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return null;
  }

  return new Date(`${trimmedValue}T00:00:00`);
}

export function formatDueDateInput(date: Date | null) {
  if (!date) {
    return "";
  }

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
