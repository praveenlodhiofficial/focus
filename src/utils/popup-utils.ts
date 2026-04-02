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
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(safeSeconds / 86400);
  const hours = Math.floor((safeSeconds % 86400) / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  if (days > 0) {
    if (hours === 0) {
      return `${days}d`;
    }

    return `${days}d ${hours}h`;
  }

  if (hours > 0) {
    if (minutes === 0) {
      return `${hours}h`;
    }

    return `${hours}h ${minutes}m`;
  }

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