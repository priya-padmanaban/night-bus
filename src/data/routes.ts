import type { Route } from "../types";

export const routes: Route[] = [
  {
    id: "route-88",
    name: "Route 88 - Last Crosstown",
    description: "A late bus crossing the city after most windows have gone dark.",
    moodTags: ["rainy", "lonely", "ordinary", "liminal"],
    stops: [
      {
        id: "finch-terminal",
        name: "Finch Street Terminal",
        transitionText: [
          "The bus pulls away from Finch Street with three people aboard and room for every version of the night.",
          "Finch Street slides backward into the glass. The driver taps the brake once, as if remembering a name.",
        ],
      },
      {
        id: "mercer-9th",
        name: "Mercer & 9th",
        transitionText: [
          "The doors open at Mercer & 9th. Nobody moves. The bus waits anyway.",
          "At Mercer & 9th, rain beads on the curb in a line bright enough to read by.",
        ],
      },
      {
        id: "laundry-row",
        name: "Laundry Row",
        transitionText: [
          "The laundromats pass in a bright, repeating sequence. Wash. Rinse. Spin. Gone.",
          "Laundry Row throws white squares of light across the aisle, then takes them back.",
        ],
      },
      {
        id: "low-bridge",
        name: "Low Bridge",
        transitionText: [
          "The bus dips under the bridge and the windows briefly become mirrors.",
          "Under Low Bridge, the ceiling lights hum louder than the engine.",
        ],
      },
      {
        id: "ashbury-market",
        name: "Ashbury Market",
        transitionText: [
          "Someone at Ashbury Market raises a hand too late. The driver slows, then keeps going.",
          "The market shutters glitter with old posters and fresh rain.",
        ],
      },
      {
        id: "north-hospital",
        name: "North Hospital",
        transitionText: [
          "At North Hospital, the bus fills with cold lobby light.",
          "A nurse in blue scrubs watches the bus arrive, then checks a watch that is not on her wrist.",
        ],
      },
      {
        id: "holloway-east",
        name: "Holloway East",
        transitionText: [
          "The city thins out. The announcements sound louder now.",
          "Holloway East arrives without storefronts, only fences and sodium light.",
        ],
      },
      {
        id: "holloway-depot",
        name: "Holloway Depot",
        transitionText: [
          "The bus reaches Holloway Depot. The engine keeps running.",
          "At Holloway Depot, the last shelter is lit from within, though nobody stands inside.",
        ],
      },
    ],
  },
];

export const endingLines = [
  "The bus idles behind you for longer than it should.",
  "The driver closes the doors only after you step away from the light.",
  "Somewhere down the block, the route announcement starts again from Finch Street.",
  "Your reflection stays in the rear window until the bus turns the corner.",
];
