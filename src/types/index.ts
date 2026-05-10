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
  requiredStorylineStage?: number;
  discoveryId?: string;
  storylineId?: string;
  stageAdvanceTo?: number;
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
  category: "passenger" | "route" | "place" | "overheard" | "strange" | "storyline";
  storylineId?: string;
};

export type StorylineStage = {
  stage: number;
  title: string;
  description: string;
};

export type Storyline = {
  id: string;
  title: string;
  shortDescription: string;
  triggerDiscoveryIds: string[];
  requiredPassengerIds?: string[];
  stages: StorylineStage[];
  endingIds: string[];
};

export type Ending = {
  id: string;
  title: string;
  text: string;
  requiredDiscoveryIds?: string[];
  requiredStorylineId?: string;
  requiredStorylineStage?: number;
  priority: number;
};

export type RideSession = {
  routeId: string;
  currentStopIndex: number;
  actionCount: number;
  actionsSinceLastStop: number;
  activePassengerIds: string[];
  shownSnippetIds: string[];
  newDiscoveryIds: string[];
  storylineStages: Record<string, number>;
  isComplete: boolean;
  moodTag: MoodTag;
};

export type SavedProgress = {
  discoveredIds: string[];
  completedRideCount: number;
  audioEnabled: boolean;
  audioVolume: number;
  melodySpeed: number;
  firstDiscoveredAt: Record<string, string>;
};

export type Observation = {
  text: string;
  kind: "opening" | "snippet" | "transition" | "ending";
  actionType?: ActionType;
};
