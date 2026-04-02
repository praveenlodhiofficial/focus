import { DISTRACTED_SITES, PRODUCTIVE_SITES } from "../constants/sites";

export function isProductive(domain: string): boolean {
  return PRODUCTIVE_SITES.some((site) => domain.includes(site));
}

export function isDistracted(domain: string): boolean {
  return DISTRACTED_SITES.some((site) => domain.includes(site));
}