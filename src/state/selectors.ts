import { snippets } from "../data/content";
import type { ActionType, RideSession, SavedProgress, Snippet } from "../types";

export function getEligibleSnippets(params: {
  snippets: Snippet[];
  session: RideSession;
  actionType: ActionType;
  savedProgress: SavedProgress;
}): Snippet[] {
  const { session, actionType, savedProgress } = params;

  return params.snippets.filter((snippet) => {
    const routeMatches = !snippet.routeId || snippet.routeId === session.routeId;
    const minStopMatches = snippet.minStopIndex === undefined || snippet.minStopIndex <= session.currentStopIndex;
    const maxStopMatches = snippet.maxStopIndex === undefined || snippet.maxStopIndex >= session.currentStopIndex;
    const passengerMatches =
      !snippet.requiredPassengerId || session.activePassengerIds.includes(snippet.requiredPassengerId);
    const discoveryMatches =
      !snippet.requiredDiscoveryId || savedProgress.discoveredIds.includes(snippet.requiredDiscoveryId);
    const storylineMatches =
      !snippet.requiredStorylineStage ||
      (snippet.storylineId && (session.storylineStages[snippet.storylineId] ?? 0) >= snippet.requiredStorylineStage);
    const notShown = snippet.repeatable || !session.shownSnippetIds.includes(snippet.id);

    return (
      snippet.actionType === actionType &&
      routeMatches &&
      minStopMatches &&
      maxStopMatches &&
      passengerMatches &&
      discoveryMatches &&
      storylineMatches &&
      notShown
    );
  });
}

export function weightedRandom<T>(items: T[]): T {
  const getWeight = (item: T) => {
    if (item && typeof item === "object" && "weight" in item && typeof item.weight === "number") {
      return item.weight;
    }
    return 1;
  };

  const total = items.reduce((sum, item) => sum + getWeight(item), 0);
  let roll = Math.random() * total;

  for (const item of items) {
    roll -= getWeight(item);
    if (roll <= 0) return item;
  }

  return items[items.length - 1];
}

export function selectSnippet(
  session: RideSession,
  actionType: ActionType,
  savedProgress: SavedProgress,
): Snippet {
  const eligible = getEligibleSnippets({ snippets, session, actionType, savedProgress });
  if (eligible.length > 0) return weightedRandom(eligible);

  const fallback = snippets.filter(
    (snippet) =>
      snippet.actionType === actionType &&
      (!snippet.routeId || snippet.routeId === session.routeId) &&
      !snippet.requiredPassengerId &&
      !snippet.requiredDiscoveryId &&
      !snippet.requiredStorylineStage &&
      !snippet.storylineId,
  );
  return weightedRandom(fallback);
}
