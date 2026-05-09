import type { Passenger } from "../types";

export const passengers: Passenger[] = [
  {
    id: "blue-bag-woman",
    name: "The Woman With the Blue Grocery Bag",
    shortDescription: "She sits near the rear door with both hands around a bag that looks heavier at every stop.",
    appearanceWeight: 3,
    routeIds: ["route-88"],
  },
  {
    id: "brown-coat-man",
    name: "The Sleeping Man in the Brown Coat",
    shortDescription: "His head rocks with the turns, but he never seems in danger of waking.",
    appearanceWeight: 3,
    routeIds: ["route-88"],
  },
  {
    id: "earbud-teenagers",
    name: "The Teenagers Sharing Earbuds",
    shortDescription: "They lean into one little pool of music and laugh without making a sound.",
    appearanceWeight: 2,
    routeIds: ["route-88"],
  },
  {
    id: "coin-counter",
    name: "The Person Counting Coins",
    shortDescription: "They sort change in small towers on their palm, always one coin short of finished.",
    appearanceWeight: 2,
    routeIds: ["route-88"],
  },
  {
    id: "silver-ring-driver",
    name: "The Driver With Silver Rings",
    shortDescription: "The rings flash each time the wheel turns, pale as little moons.",
    appearanceWeight: 1,
    routeIds: ["route-88"],
  },
];
