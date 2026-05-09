import { passengers } from "../data/passengers";
import { routes } from "../data/routes";
import type { MoodTag, RideSession } from "../types";
import { weightedRandom } from "./selectors";

const defaultRoute = routes[0];

function selectActivePassengers(routeId: string): string[] {
  const routePassengers = passengers.filter((passenger) => !passenger.routeIds || passenger.routeIds.includes(routeId));
  const selected = routePassengers
    .filter((passenger) => Math.random() * 4 < passenger.appearanceWeight)
    .map((passenger) => passenger.id);

  return [...new Set([...selected, "silver-ring-driver"])].slice(0, 4);
}

export function createRideSession(routeId = defaultRoute.id): RideSession {
  const route = routes.find((item) => item.id === routeId) ?? defaultRoute;
  return {
    routeId: route.id,
    currentStopIndex: 0,
    actionCount: 0,
    actionsSinceLastStop: 0,
    activePassengerIds: selectActivePassengers(route.id),
    shownSnippetIds: [],
    newDiscoveryIds: [],
    storylineStages: {},
    isComplete: false,
    moodTag: weightedRandom(route.moodTags.map((tag: MoodTag) => ({ tag, weight: tag === "ordinary" ? 2 : 1 }))).tag,
  };
}
