import type { SavedProgress } from "../types";

const STORAGE_KEY = "night-bus-progress-v1";

export const defaultProgress: SavedProgress = {
  discoveredIds: [],
  completedRideCount: 0,
  audioEnabled: false,
  firstDiscoveredAt: {},
};

function isProgress(value: unknown): value is SavedProgress {
  if (!value || typeof value !== "object") return false;
  const candidate = value as SavedProgress;
  return (
    Array.isArray(candidate.discoveredIds) &&
    typeof candidate.completedRideCount === "number" &&
    typeof candidate.audioEnabled === "boolean" &&
    !!candidate.firstDiscoveredAt &&
    typeof candidate.firstDiscoveredAt === "object"
  );
}

export function loadProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    if (!isProgress(parsed)) return defaultProgress;
    return {
      discoveredIds: [...new Set(parsed.discoveredIds.filter((id) => typeof id === "string"))],
      completedRideCount: Math.max(0, parsed.completedRideCount),
      audioEnabled: parsed.audioEnabled,
      firstDiscoveredAt: parsed.firstDiscoveredAt ?? {},
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: SavedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // The ride should continue even when storage is unavailable.
  }
}

export function resetProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore unavailable storage.
  }
}
