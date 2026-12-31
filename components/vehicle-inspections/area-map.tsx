import { areaPath, getArea, type Area, type InspectorKey } from "@/lib/areas"
import { mechanicalAreaPath } from "@/lib/areas/mechanical"
import { CITY_PINS, CONTEXT_PATHS, COVERED_PATH, MAP_VIEWBOX, MINOR_LABELS, REGION_LABELS, REGION_PATHS, SOUTH_COAST_MAP, type AreaMapShapes } from "@/lib/areas/map-shapes"
import { cn } from "@/lib/utils"

// The areas we cover as a map: every county and city page is a link. Plain server-rendered SVG built from ONS
// boundaries by scripts/build-area-map.mjs, so there are no map tiles, scripts or cookies. `highlight` takes an
// area slug and marks that county or city, for use on the area pages themselves. `service="mechanical"` points every
// county and city at its mechanical inspection page instead of its pre-purchase one.
//
// There are two maps. The main one is every county we cover, from Nottinghamshire down to the south coast.
// `map="south-coast"` is the south coast counties again, drawn closer in so each of its ten cities has room for a pin
// and its name. A south coast area page gets the closer map without asking, as long as its own county or city is on
// it: Kent is only an edge of the closer map, so the Kent page shows the main one.

type MapKey = "main" | InspectorKey

const MAPS: Record<MapKey, AreaMapShapes & { label: string }> = {
  main: {
    viewBox: MAP_VIEWBOX,
    regionPaths: REGION_PATHS,
    contextPaths: CONTEXT_PATHS,
    coveredPath: COVERED_PATH,
    regionLabels: REGION_LABELS,
    minorLabels: MINOR_LABELS,
    cityPins: CITY_PINS,
    label: "Map of the counties and cities we cover. Each one links to its page.",
  },
  "south-coast": {
    ...SOUTH_COAST_MAP,
    label: "Map of the south coast counties and cities we cover: West Sussex, Surrey and Hampshire, up to the London border, with Kent to the east. Each one links to its page.",
  },
}

const PIN_LABEL: Record<"left" | "right" | "below" | "above", { dx: number; dy: string; anchor: "start" | "middle" | "end" }> = {
  left: { dx: -15, dy: "0", anchor: "end" },
  right: { dx: 15, dy: "0", anchor: "start" },
  below: { dx: 0, dy: "1.05em", anchor: "middle" },
  above: { dx: 0, dy: "-1.05em", anchor: "middle" },
}

type MapService = "pre-purchase" | "mechanical"

export function AreaMap({ highlight, className, service = "pre-purchase", map }: { highlight?: string; className?: string; service?: MapService; map?: MapKey }) {
  const mechanical = service === "mechanical"
  const hrefFor = (area: Area) => (mechanical ? mechanicalAreaPath(area) : areaPath(area))
  const labelFor = (area: Area) => `${mechanical ? "Mechanical inspections" : "Car inspections"} in ${area.name}`
  const group = highlight ? getArea(highlight)?.inspector : undefined
  const onGroupMap = group && highlight ? highlight in MAPS[group].regionPaths || highlight in MAPS[group].cityPins : false
  const shapes = MAPS[map ?? (onGroupMap ? group : undefined) ?? "main"]
  const regions = Object.entries(shapes.regionPaths).flatMap(([slug, d]) => {
    const area = getArea(slug)
    return area ? [{ slug, d, area }] : []
  })
  const pins = Object.entries(shapes.cityPins).flatMap(([slug, pin]) => {
    const area = getArea(slug)
    return area ? [{ slug, pin, area }] : []
  })

  return (
    <figure className={cn("mx-auto w-full max-w-3xl", className)}>
      <svg
        viewBox={`0 0 ${shapes.viewBox.width} ${shapes.viewBox.height}`}
        className="h-auto w-full select-none"
        role="group"
        aria-label={shapes.label}
      >
        <g aria-hidden="true">
          {shapes.contextPaths.map((county) => (
            <path key={county.name} d={county.d} className="fill-slate-100 stroke-white" strokeWidth={1.5} strokeLinejoin="round" />
          ))}
          {/* Covered land that has no county page of its own: the same colour as a covered county, with no link. */}
          {shapes.coveredPath && <path d={shapes.coveredPath} className="fill-primary/20 stroke-white" strokeWidth={2} strokeLinejoin="round" />}
        </g>

        {regions.map(({ slug, d, area }) => {
          const on = slug === highlight
          return (
            <a key={slug} href={hrefFor(area)} aria-label={labelFor(area)} className="group cursor-pointer outline-none">
              <title>{area.name}</title>
              <path
                d={d}
                strokeWidth={2}
                strokeLinejoin="round"
                className={cn(
                  "stroke-white transition-[fill] duration-200",
                  on ? "fill-primary" : "fill-primary/20 group-hover:fill-primary/40 group-focus-visible:fill-primary/40",
                )}
              />
            </a>
          )
        })}

        {/* Labels sit above every outline and let the pointer through, so hovering a label still lights its region. */}
        <g className="pointer-events-none" aria-hidden="true">
          {regions.flatMap(({ slug }) => {
            const label = shapes.regionLabels[slug]
            if (!label) return []
            const on = slug === highlight
            const spots =
              label.phoneX !== undefined && label.phoneY !== undefined
                ? [
                    { key: "phone", x: label.phoneX, y: label.phoneY, show: "sm:hidden" },
                    { key: "wide", x: label.x, y: label.y, show: "hidden sm:inline" },
                  ]
                : [{ key: "all", x: label.x, y: label.y, show: "" }]
            return spots.map((spot) => (
              <text
                key={`${slug}-${spot.key}`}
                x={spot.x}
                y={spot.y}
                textAnchor="middle"
                dominantBaseline="central"
                strokeWidth={on ? 0 : 6}
                strokeLinejoin="round"
                paintOrder="stroke"
                className={cn(
                  "text-[38px] font-bold sm:text-[25px]",
                  on ? "fill-white" : "fill-slate-900 stroke-white",
                  spot.show,
                )}
              >
                {label.text}
              </text>
            ))
          })}
          {shapes.minorLabels.map((label) => (
            <text
              key={label.text}
              x={label.x}
              y={label.y}
              textAnchor="middle"
              dominantBaseline="central"
              strokeWidth={5}
              strokeLinejoin="round"
              paintOrder="stroke"
              className="hidden fill-slate-700 stroke-white text-[16px] font-semibold sm:inline"
            >
              {label.text}
            </text>
          ))}
        </g>

        {pins.map(({ slug, pin, area }) => {
          const on = slug === highlight
          const sides =
            pin.phoneSide && pin.phoneSide !== pin.side
              ? [
                  { key: "phone", label: PIN_LABEL[pin.phoneSide], show: "sm:hidden" },
                  { key: "wide", label: PIN_LABEL[pin.side], show: "hidden sm:inline" },
                ]
              : [{ key: "all", label: PIN_LABEL[pin.side], show: "" }]
          return (
            <a key={slug} href={hrefFor(area)} aria-label={labelFor(area)} className="group cursor-pointer outline-none">
              <title>{area.name}</title>
              <circle cx={pin.x} cy={pin.y} r={26} fill="transparent" />
              <circle
                cx={pin.x}
                cy={pin.y}
                r={on ? 11 : 8}
                strokeWidth={3}
                className="origin-center fill-primary stroke-white transition-transform duration-200 [transform-box:fill-box] group-hover:scale-125 group-focus-visible:scale-125"
              />
              {sides.map(({ key, label, show }) => (
              <text
                key={key}
                x={pin.x + label.dx}
                y={pin.y}
                dy={label.dy}
                textAnchor={label.anchor}
                dominantBaseline="central"
                strokeWidth={5}
                strokeLinejoin="round"
                paintOrder="stroke"
                className={cn(
                  "fill-slate-900 stroke-white text-[31px] group-hover:fill-primary group-focus-visible:fill-primary sm:text-[20px]",
                  on ? "font-bold" : "font-semibold",
                  show,
                )}
              >
                {pin.text}
              </text>
              ))}
            </a>
          )
        })}
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-sm border border-primary/30 bg-primary/20" aria-hidden="true" /> Areas we cover
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-primary ring-2 ring-white" aria-hidden="true" /> Cities with their own page
        </span>
        <span className="basis-full text-center text-[11px] leading-snug text-muted-foreground/80">
          Contains OS data © Crown copyright and database right 2024. Source: Office for National Statistics, Open Government Licence v3.0.
        </span>
      </figcaption>
    </figure>
  )
}
