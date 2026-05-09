export type MoodTag = "rainy" | "lonely" | "ordinary" | "liminal" | "foggy";

export type ActionType =
  | "window"
  | "passengers"
  | "signs"
  | "floor"
  | "listen"
  | "nextStop";

export type Stop = {
  id: string;
  name: string;
  transitionText: string[];
};

export type Route = {
  id: string;
  name: string;
  description: string;
  stops: Stop[];
  moodTags: MoodTag[];
};

export type Snippet = {
  id: string;
  actionType: ActionType;
  text: string;
  routeId?: string;
  moodTags?: MoodTag[];
  minStopIndex?: number;
  maxStopIndex?: number;
  requiredPassengerId?: string;
  requiredDiscoveryId?: string;
  discoveryId?: string;
  weight?: number;
  repeatable?: boolean;
};

export type Passenger = {
  id: string;
  name: string;
  shortDescription: string;
  appearanceWeight: number;
  routeIds?: string[];
  snippetIds?: string[];
};

export type Discovery = {
  id: string;
  title: string;
  description: string;
  category: "passenger" | "route" | "place" | "overheard" | "strange";
};

export type RideSession = {
  routeId: string;
  currentStopIndex: number;
  actionCount: number;
  actionsSinceLastStop: number;
  activePassengerIds: string[];
  shownSnippetIds: string[];
  newDiscoveryIds: string[];
  isComplete: boolean;
  moodTag: MoodTag;
};

export type SavedProgress = {
  discoveredIds: string[];
  completedRideCount: number;
  audioEnabled: boolean;
  firstDiscoveredAt: Record<string, string>;
};

export type Observation = {
  text: string;
  kind: "opening" | "snippet" | "transition" | "ending";
  actionType?: ActionType;
};
