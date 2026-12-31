import type { Area, InspectorKey } from "./types"

// Areas that Henry does not attend in person. Henry, 31 December 2026: the pages for these places read the same as
// every other area page and keep him as the voice ("I'm Henry"), but they must not say who is at the car. So they
// never say "I'll be the one looking at the car" or "I do every inspection myself", and they never mention anyone
// else either. The page components use "we" for what happens at the car on these pages.
export type LocalInspector = {
  /** The group's name on the home page list and its map. */
  region: string
  /** One line on where the group is, shown under its name on the home page list. No miles or routes. */
  summary: string
  /**
   * Whether the EV battery State of Health check is offered on these pages. Off for the south coast until Henry
   * confirms the Autel kit used there runs the battery test: he had not checked on 31 December 2026. Set it to true
   * and the battery check comes back on every page in the group, with nothing else to change.
   */
  evBattery: boolean
}

export const INSPECTORS: Record<InspectorKey, LocalInspector> = {
  "south-coast": {
    region: "South coast and Kent",
    summary: "West Sussex, Surrey, Hampshire, Kent and Brighton, right up to the London border.",
    evBattery: false,
  },
}

export function inspectorFor(area: Area) {
  return area.inspector ? INSPECTORS[area.inspector] : undefined
}
