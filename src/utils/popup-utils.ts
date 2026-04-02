export function normalizeDomain(value: string): string {
  try {
    const normalized = value.startsWith("http://") || value.startsWith("https://")
      ? new URL(value).hostname
      : value;
    return normalized.replace(/^www\./, "").toLowerCase();
  } catch {
    return value.replace(/^www\./, "").toLowerCase();
  }
}

export function getDomainInitial(value: string): string {
  const domain = normalizeDomain(value);
  const initial = domain.replace(/[^a-z0-9]/gi, "").charAt(0);
  return (initial || domain.charAt(0) || "?").toUpperCase();
}

export function getFaviconByDomain(value: string): string {
  const domain = normalizeDomain(value);
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}

export function formatSeconds(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${seconds}s`;
  }

  if (seconds === 0) {
    return `${minutes}m`;
  }

  return `${minutes}m ${seconds}s`;
}

export function formatPct(value: number, total: number): number {
  if (total <= 0) {
    return 0;
  }

  return Math.max(6, Math.round((value / total) * 100));
}