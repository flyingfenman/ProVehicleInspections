import type { Area } from "./types"
import { london } from "./london"
import { essex } from "./essex"
import { luton } from "./luton"
import { cambridge } from "./cambridge"
import { peterborough } from "./peterborough"
import { leicester } from "./leicester"
import { nottingham } from "./nottingham"
import { birmingham } from "./birmingham"
import { coventry } from "./coventry"
import { northampton } from "./northampton"
import { norwich } from "./norwich"
import { ipswich } from "./ipswich"
import { hertfordshire } from "./hertfordshire"
import { cambridgeshire } from "./cambridgeshire"
import { suffolk } from "./suffolk"
import { norfolk } from "./norfolk"
import { lincolnshire } from "./lincolnshire"
import { nottinghamshire } from "./nottinghamshire"
import { northamptonshire } from "./northamptonshire"
import { leicestershire } from "./leicestershire"
import { bedfordshire } from "./bedfordshire"
import { westMidlands } from "./west-midlands"
import { warwickshire } from "./warwickshire"
import { bognorRegis } from "./bognor-regis"
import { chichester } from "./chichester"
import { worthing } from "./worthing"
import { brighton } from "./brighton"
import { portsmouth } from "./portsmouth"
import { southampton } from "./southampton"
import { winchester } from "./winchester"
import { guildford } from "./guildford"
import { crawley } from "./crawley"
import { horsham } from "./horsham"
import { westSussex } from "./west-sussex"
import { surrey } from "./surrey"
import { hampshire } from "./hampshire"
import { kent } from "./kent"
import { INSPECTORS } from "./inspectors"
import type { InspectorKey } from "./types"

export type { Area, AreaFaq, InspectorKey } from "./types"
export { INSPECTORS, inspectorFor, type LocalInspector } from "./inspectors"

// Cities first, then counties, in the order they are listed on the site. The south coast follows as a group of its
// own (see ./inspectors.ts). It is drawn by county borders, not by distance: all of West Sussex, Surrey, Hampshire and
// Kent, with Brighton and Hove and the Lewes district.
export const areas: Area[] = [
  london,
  essex,
  luton,
  cambridge,
  peterborough,
  leicester,
  nottingham,
  birmingham,
  coventry,
  northampton,
  norwich,
  ipswich,
  hertfordshire,
  cambridgeshire,
  suffolk,
  norfolk,
  lincolnshire,
  nottinghamshire,
  northamptonshire,
  leicestershire,
  bedfordshire,
  westMidlands,
  warwickshire,
  bognorRegis,
  chichester,
  worthing,
  brighton,
  portsmouth,
  southampton,
  winchester,
  guildford,
  crawley,
  horsham,
  westSussex,
  surrey,
  hampshire,
  kent,
]

export const cityAreas = areas.filter((area) => area.kind === "city")
export const countyAreas = areas.filter((area) => area.kind === "county")

// The same lists split for the home page: the original cities and counties, then the south coast as a group of its
// own, cities before counties.
export const henryCityAreas = cityAreas.filter((area) => !area.inspector)
export const henryCountyAreas = countyAreas.filter((area) => !area.inspector)
export const inspectorGroups = (Object.keys(INSPECTORS) as InspectorKey[]).map((key) => ({
  key,
  ...INSPECTORS[key],
  areas: areas.filter((area) => area.inspector === key),
}))

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug)
}

export function areaPath(area: Area) {
  return `/${area.slug}`
}

export { SERVICE_AREA } from "./service-area"

// schema.org areaServed for the business: the counties and the cities, each typed, so the business markup and the
// Google Business Profile list match.
export const AREA_SERVED = [
  ...countyAreas.map((area) => ({ "@type": "AdministrativeArea", name: area.name })),
  { "@type": "AdministrativeArea", name: "Rutland" },
  ...cityAreas.map((area) => ({ "@type": "City", name: area.name })),
]

// The same list for the EV battery check, which leaves out the south coast until the battery test is offered there.
const offersEvBattery = (area: Area) => !area.inspector || INSPECTORS[area.inspector].evBattery
export const EV_AREA_SERVED = [
  ...countyAreas.filter(offersEvBattery).map((area) => ({ "@type": "AdministrativeArea", name: area.name })),
  { "@type": "AdministrativeArea", name: "Rutland" },
  ...cityAreas.filter(offersEvBattery).map((area) => ({ "@type": "City", name: area.name })),
]

/** Meta description, under 160 characters for every area. */
export function areaDescription(area: Area) {
  // The south coast pages never say who is at the car, and the report is promised within 24 hours.
  if (area.inspector) return `We come to the car anywhere in ${area.name}: diagnostics, road test, history check and a written report within 24 hours. From £249.99, no mileage charge.`
  return `Henry comes to the car anywhere in ${area.name}: diagnostics, road test, history check and a same-day video report. From £249.99, no mileage charge.`
}
