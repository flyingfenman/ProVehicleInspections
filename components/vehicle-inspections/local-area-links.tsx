import Link from "next/link"
import { MapPin } from "lucide-react"
import { areaPath, henryCityAreas, henryCountyAreas, inspectorGroups, type Area } from "@/lib/areas"
import { mechanicalAreaPath } from "@/lib/areas/mechanical"
import { AreaMap } from "@/components/vehicle-inspections/area-map"

// Every area page on the home page, just above the FAQs: the clickable map, then the same pages as plain links, grouped.
// The mechanical inspection page shows the same card with `service="mechanical"`, which links to the mechanical page
// for each area instead. The places a local inspector covers (the south coast) follow as a group of their own, with
// their own closer map, so each of those cities is a pin and a link like the others.
export function LocalAreaLinks({ service = "pre-purchase" }: { service?: "pre-purchase" | "mechanical" } = {}) {
  const pathFor = service === "mechanical" ? mechanicalAreaPath : areaPath
  const groups = [
    ["Cities", henryCityAreas],
    ["Counties", henryCountyAreas],
  ] as const

  const links = (group: readonly Area[]) => (
    <div className="mt-2 flex flex-wrap gap-2">
      {group.map((area) => (
        <Link
          key={area.slug}
          href={pathFor(area)}
          className="inline-flex min-h-11 items-center rounded-full border border-primary/30 bg-white px-3 py-2 text-sm font-semibold text-primary transition hover:bg-primary/5"
        >
          {area.name}
        </Link>
      ))}
    </div>
  )

  return (
    <div id="areas" className="scroll-mt-24 rounded-2xl border border-border bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <MapPin className="h-5 w-5 text-primary" />
        <h3 className="font-bold">Areas we cover</h3>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Tap your county or city to see where we inspect there. Same price everywhere we cover, with no mileage or call-out charge.
      </p>
      <AreaMap className="mt-5" service={service} />
      {groups.map(([label, group]) => (
        <div key={label} className="mt-4">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">{label}</p>
          {links(group)}
        </div>
      ))}
      {inspectorGroups.map((group) => (
        <div key={group.key} id={`areas-${group.key}`} className="mt-6 scroll-mt-24 border-t border-border pt-5">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">{group.region}</p>
          <p className="mt-2 text-sm text-muted-foreground">{group.summary}</p>
          <AreaMap className="mt-5" service={service} map={group.key} />
          <div className="mt-4">{links(group.areas)}</div>
        </div>
      ))}
    </div>
  )
}
