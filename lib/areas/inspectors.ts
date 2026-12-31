import type { Area, InspectorKey } from "./types"

// Areas where a local inspector attends the car and Henry writes the report and deals with the customer. The area
// pages for these places say so plainly: they must never say Henry will be the one at the car.
//
// South coast (Henry, 31 December 2026): a qualified mobile mechanic based in Bognor Regis, covering 40 miles around
// it. The pages give his trade and his base town only, never his name or postcode. What is said about him is what
// he told Henry in writing: a fully qualified mobile mechanic, public liability insurance, Autel diagnostic equipment.
export type LocalInspector = {
  /** The group's name on the home page list and its map. */
  region: string
  /** One line on where the group is, shown under its name on the home page list. No miles or routes. */
  summary: string
  /** The town the inspector works from, as written on the pages. */
  base: string
  /**
   * Whether the EV battery State of Health check is offered on this inspector's pages. Off for the south coast until
   * Henry confirms the inspector's Autel kit runs the battery test: he had not checked on 31 December 2026. Set it
   * to true and the battery check comes back on every page in the group, with nothing else to change.
   */
  evBattery: boolean
}

export const INSPECTORS: Record<InspectorKey, LocalInspector> = {
  "south-coast": {
    region: "South coast",
    summary: "West Sussex and the parts of Hampshire, Surrey and East Sussex around it, covered from Bognor Regis.",
    base: "Bognor Regis",
    evBattery: false,
  },
}

export function inspectorFor(area: Area) {
  return area.inspector ? INSPECTORS[area.inspector] : undefined
}
