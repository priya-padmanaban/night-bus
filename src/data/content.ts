import baseContent from "./contentPack.json";
import { discoveries as baseDiscoveries } from "./discoveries";
import { endingLines as baseEndingLines } from "./routes";
import { snippets as baseSnippets } from "./snippets";
import type { Discovery, Ending, Passenger, Snippet, Storyline } from "../types";

const passengerIdAliases: Record<string, string> = {
  "silver-rings-driver": "silver-ring-driver",
  "shared-earbuds-teens": "earbud-teenagers",
};

function normalizePassengerId(id?: string): string | undefined {
  return id ? (passengerIdAliases[id] ?? id) : undefined;
}

function normalizeSnippet(snippet: Snippet): Snippet {
  return {
    ...snippet,
    requiredPassengerId: normalizePassengerId(snippet.requiredPassengerId),
  };
}

function uniqueById<T extends { id: string }>(items: T[]): T[] {
  const byId = new Map<string, T>();
  for (const item of items) {
    byId.set(item.id, item);
  }
  return [...byId.values()];
}

const pack = baseContent as {
  storylines: Storyline[];
  discoveries: Discovery[];
  snippets: Snippet[];
  endings: Ending[];
};

export const storylines: Storyline[] = pack.storylines.map((storyline) => ({
  ...storyline,
  requiredPassengerIds: storyline.requiredPassengerIds?.map((id) => normalizePassengerId(id) ?? id),
}));

export const discoveries: Discovery[] = uniqueById([...baseDiscoveries, ...pack.discoveries]);

export const snippets: Snippet[] = uniqueById([...baseSnippets, ...pack.snippets.map(normalizeSnippet)]);

export const endings: Ending[] = [
  ...pack.endings,
  ...baseEndingLines.map((text, index) => ({
    id: `base-ending-${index + 1}`,
    title: "Holloway Depot",
    text,
    priority: 1,
  })),
];

export function getStorylineTitle(storylineId: string): string {
  return storylines.find((storyline) => storyline.id === storylineId)?.title ?? storylineId;
}
