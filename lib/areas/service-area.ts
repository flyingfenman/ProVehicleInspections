import { INSPECTORS } from "./inspectors"

// The service area in words, written once so every page, the schema and llms.txt say the same thing.

// The original counties and cities, from London up through East Anglia and the Midlands.
const HENRY = {
  long: "Greater London, Essex, Hertfordshire, Bedfordshire, Cambridgeshire, Suffolk, Norfolk, Northamptonshire, Leicestershire, Rutland, Nottinghamshire, South Lincolnshire, the West Midlands and Warwickshire",
  short: "London, Essex, Hertfordshire, East Anglia and the Midlands",
  cities: "London, Luton, Cambridge, Peterborough, Leicester, Nottingham, Birmingham, Coventry, Northampton, Norwich and Ipswich",
}

// The south coast and Kent (./inspectors.ts), by county borders: all of West Sussex, Surrey, Hampshire and Kent, with
// Brighton and Hove and the Lewes district of East Sussex.
const SOUTH_COAST = {
  long: "West Sussex, Surrey, Hampshire, Kent and Brighton",
  short: "the south coast and Kent",
  cities: "Bognor Regis, Chichester, Worthing, Brighton, Portsmouth, Southampton, Winchester, Guildford, Crawley and Horsham",
}

const everywhere = {
  long: `${HENRY.long.replace(" and Warwickshire", ", Warwickshire")}, ${SOUTH_COAST.long}`,
  short: `${HENRY.short.replace(" and the Midlands", ", the Midlands")}, ${SOUTH_COAST.short}`,
  cities: `${HENRY.cities.replace(" and Ipswich", ", Ipswich")}, ${SOUTH_COAST.cities}`,
}

// The EV battery check is only offered where the kit runs the test, so it has its own wording until it is offered
// on the south coast (evBattery in ./inspectors.ts).
const evEverywhere = INSPECTORS["south-coast"].evBattery

export const SERVICE_AREA = {
  // The whole area, for sentences: "We cover ...".
  long: everywhere.long,
  // For titles and descriptions where there is no room for the list.
  short: everywhere.short,
  // The cities, for sentences that name where we go.
  cities: everywhere.cities,
  // Where the EV battery State of Health check is offered, in the same two lengths.
  evLong: evEverywhere ? everywhere.long : HENRY.long,
  evShort: evEverywhere ? everywhere.short : HENRY.short,
}
