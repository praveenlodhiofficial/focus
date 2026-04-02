export function todayString(): string {
  return new Date().toDateString();
}

export function getDayIndex(): number {
  return new Date().getDay();
}