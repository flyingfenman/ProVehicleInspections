import Image from "next/image"
import Link from "next/link"
import { ReviewsSlider } from "@/components/reviews-slider"
import { AreaMap } from "@/components/vehicle-inspections/area-map"
import { Reviews } from "@/components/vehicle-inspections/sections/reviews"
import { WhatWeCheck } from "@/components/vehicle-inspections/sections/what-we-check"
import { WhatsIncluded } from "@/components/vehicle-inspections/whats-included"
import { areaPath, areas, inspectorFor, type Area, type LocalInspector } from "@/lib/areas"
import { inspectionPhotos } from "@/lib/inspection-photos"
import {
  ArrowRight,
  BatteryCharging,
  Check,
  ChevronDown,
  ClipboardList,
  FileText,
  MapPin,
  Route,
  ShieldCheck,
} from "lucide-react"

const BRAND = "Pro Vehicle Inspections"
const SITE_URL = "https://www.provehicleinspections.com"

// The same answers on every area page, in Henry's words, with the place name filled in.
function areaFaqs(name: string) {
  return [
    {
      question: `Do you charge extra to come out to ${name}?`,
      answer: `No. It's the same price anywhere in ${name}: £249.99 for a Standard inspection, £299.99 for Premium, and £49.99 on top if you want the EV battery health check. No mileage or call-out charge.`,
    },
    {
      question: "Can you inspect a car at a dealer?",
      answer:
        "Yes. Tell the dealer an independent inspector is coming and I'll sort the time out with them. I inspect it on their site and road test it where they allow it.",
    },
    {
      question: "What about a private seller's driveway?",
      answer:
        "Yes, I do plenty of those. Ask the seller to have the keys, the V5C and any service history ready, and somewhere level to park. If you give me their number I can arrange it with them myself.",
    },
    {
      question: "Do I need to be there?",
      answer:
        "No. Most people aren't. I inspect the car with the seller or dealer, send you the video, photos and report afterwards, and then we go through it together.",
    },
    {
      question: "Are you qualified and insured?",
      answer:
        "Yes. I hold a Level 3 Extended Diploma in Engineering and grew up in the motor trade. I carry motor trade insurance, which covers the road test, along with public liability and professional indemnity insurance.",
    },
    {
      question: "Will you tell me whether to buy it?",
      answer:
        "I'll tell you what I found, what matters, what doesn't, and roughly what it'll cost to put right. The decision is yours, but you'll get my honest view. I get nothing from the sale either way.",
    },
  ]
}

// The answers for an area a local inspector covers (lib/areas/inspectors.ts). Still Henry talking, because he takes
// the booking, writes the report and goes through it with the buyer, but nothing here says he will be at the car.
// What is said about the inspector is only what he has told Henry in writing: a qualified mobile mechanic with public
// liability insurance. Do not copy Henry's own qualifications or insurance across to him.
function inspectorAreaFaqs(name: string, inspector: LocalInspector) {
  return [
    {
      question: `Do you charge extra to come out to ${name}?`,
      answer: inspector.evBattery
        ? `No. It's the same price anywhere in ${name}: £249.99 for a Standard inspection, £299.99 for Premium, and £49.99 on top if you want the EV battery health check. No mileage or call-out charge.`
        : `No. It's the same price anywhere in ${name}: £249.99 for a Standard inspection and £299.99 for Premium. No mileage or call-out charge.`,
    },
    {
      question: `Who inspects the car in ${name}?`,
      answer: `My south coast inspector, a qualified mobile mechanic based in ${inspector.base} who carries public liability insurance. He works through my checklist at the car and photographs every point in our inspection app. I'm Henry, I own Pro Vehicle Inspections, and I write your report and go through it with you.`,
    },
    {
      question: "Can you inspect a car at a dealer?",
      answer:
        "Yes. Tell the dealer an independent inspector is coming and I'll sort the time out with them. The car is inspected on their site and road tested where they allow it.",
    },
    {
      question: "What about a private seller's driveway?",
      answer:
        "Yes. Ask the seller to have the keys, the V5C and any service history ready, and somewhere level to park. If you give me their number I can arrange it with them myself.",
    },
    {
      question: "Do I need to be there?",
      answer:
        "No. Most people aren't. The car is inspected with the seller or dealer, I send you the video, photos and report within 24 hours, and then we go through it together.",
    },
    {
      question: "Will you tell me whether to buy it?",
      answer:
        "I'll tell you what was found, what matters, what doesn't, and roughly what it'll cost to put right. The decision is yours, but you'll get my honest view. We get nothing from the sale either way.",
    },
  ]
}

function formatUpdated(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export function LocalInspectionPage({ area }: { area: Area }) {
  const url = `${SITE_URL}${areaPath(area)}`
  // Set where a local inspector attends the car instead of Henry: the wording below changes so it never says Henry
  // will be at the car, the report is promised within 24 hours, and the EV battery check shows only if he offers it.
  const inspector = inspectorFor(area)
  const ev = inspector ? inspector.evBattery : true
  const faqs = inspector ? inspectorAreaFaqs(area.name, inspector) : areaFaqs(area.name)
  const related = area.related.map((slug) => areas.find((other) => other.slug === slug)).filter((other): other is Area => Boolean(other))

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: area.h1,
      serviceType: "Pre-purchase vehicle inspection",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: { "@type": area.schemaType, name: area.name },
      url,
      offers: [
        { "@type": "Offer", name: "Standard Inspection", price: "249.99", priceCurrency: "GBP" },
        { "@type": "Offer", name: "Premium Inspection", price: "299.99", priceCurrency: "GBP" },
        ...(ev ? [{ "@type": "Offer", name: "EV Battery Health Check", price: "149.99", priceCurrency: "GBP" }] : []),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: area.h1, item: url },
      ],
    },
  ]

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-white py-10 sm:py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Link href="/" className="-my-3.5 inline-block py-3.5 text-sm font-semibold text-primary hover:underline">
              Vehicle inspections
            </Link>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{area.h1}</h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {inspector
                ? `Buying a used car in ${area.name}? We come to the car, go over it properly and tell you straight what we find, before you hand any money over.`
                : `Buying a used car in ${area.name}? I'll come to the car, go over it properly and tell you straight what I find, before you hand any money over.`}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold">
              <span className="rounded-full border bg-white px-4 py-2">Standard £249.99</span>
              <span className="rounded-full border bg-white px-4 py-2">Premium £299.99</span>
              {ev && <span className="rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-primary">EV battery check £149.99</span>}
            </div>
            <p className="mx-auto mt-4 inline-flex max-w-2xl items-center gap-2 text-sm font-semibold text-muted-foreground">
              <Route className="h-4 w-4 shrink-0 text-primary" /> Same price anywhere in {area.name}, no mileage charge
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex h-13 items-center justify-center rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground transition hover:bg-primary/90"
              >
                Book an Inspection <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/sample-report"
                className="inline-flex h-13 items-center justify-center rounded-xl border border-border bg-white px-7 py-3.5 text-base font-bold transition hover:bg-muted/30"
              >
                <FileText className="mr-2 h-4 w-4" /> View Sample Report
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[0.75fr_1.25fr] md:items-center lg:gap-12">
            <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-border bg-white shadow-md md:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element -- the same photo the home page uses */}
              <img src="/henry.webp" alt={`Henry from ${BRAND}`} width={750} height={1000} loading="lazy" className="h-auto w-full object-contain" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-bold text-primary">
                <MapPin className="h-4 w-4" /> Mobile inspections in {area.name}
              </div>
              {inspector ? (
                <>
                  <h2 className="mt-4 text-3xl font-bold sm:text-4xl">I&apos;m Henry. A local mechanic inspects the car and I write your report.</h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    I run {BRAND}. Cars in {area.name} are inspected by my south coast inspector, a qualified mobile mechanic based {area.name === inspector.base ? "here in the town" : `in ${inspector.base}`}. He comes to the car, whether it&apos;s on a dealer&apos;s forecourt or on someone&apos;s driveway, and checks it properly before you pay for it.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    He scans every module with Autel diagnostic equipment, goes over the body, tyres and interior, and takes the car for a road test. He works through my checklist point by point and photographs each one in our inspection app, so nothing gets missed.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    I write your report from his photos, scan results and notes, and you have it within 24 hours with the video and photos. Then I go through it with you myself. Neither of us works for the seller and we get nothing from the sale. If the car is good, I&apos;ll say so. If it isn&apos;t, I&apos;ll tell you that too, and roughly what it&apos;ll cost to put right.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-4 text-3xl font-bold sm:text-4xl">I&apos;m Henry. I&apos;ll be the one looking at the car.</h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    I inspect used cars for people buying in {area.name}. I come to the car, whether it&apos;s on a dealer&apos;s forecourt or on someone&apos;s driveway, and I check it properly before you pay for it.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    I scan every module with my diagnostic tablet, go over the body, tyres and interior, and take it for a road test. You get a video of me walking round the car explaining what I found, plus photos and a written report, the same day. Then we go through it together.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    I don&apos;t work for the seller and I get nothing from the sale. If the car is good, I&apos;ll say so. If it isn&apos;t, I&apos;ll tell you that too, and roughly what it&apos;ll cost to put right.
                  </p>
                </>
              )}

              <p className="mt-6 text-sm font-semibold">Places {inspector ? "we" : "I"} cover in and around {area.name}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {area.nearby.map((place) => (
                  <span key={place} className="rounded-full border border-border bg-slate-50 px-3 py-1.5 text-sm font-medium">
                    {place}
                  </span>
                ))}
              </div>
              {area.postcodes && <p className="mt-3 text-sm text-muted-foreground">Postcodes {area.postcodes}.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
                <Image
                  src={inspectionPhotos.rangeRover.src}
                  alt={inspectionPhotos.rangeRover.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: inspectionPhotos.rangeRover.position }}
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">A Range Rover Sport up on my ramps at a dealer, before its Premium inspection.</figcaption>
            </figure>

            <div className="rounded-3xl border border-border bg-white p-5 sm:p-6">
              <h3 className="text-xl font-bold">Every inspection includes</h3>
              <div className="mt-4 space-y-3 text-sm">
                {[
                  "Full-system diagnostic scan",
                  "Road test",
                  "History check: finance, write-off, stolen and mileage",
                  "Body, tyres and interior checks",
                  "Powertrain-specific checks for petrol, diesel, hybrid or EV",
                  "Video review of the car",
                  inspector ? "Photos and a written report within 24 hours" : "Photos and a written report the same day",
                  "We go through the findings together",
                  "No call-out or mileage charge: the price is the price",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatWeCheck eyebrow="What's covered" title={`What ${inspector ? "we" : "I"} check on a car in ${area.name}`} className="bg-white" />

      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Choose the inspection that suits the car</h2>
              <p className="mt-2 text-muted-foreground">The same price anywhere in {area.name}. No quote to ask for first.</p>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                <p className="text-sm font-bold text-primary">Standard Inspection</p>
                <p className="mt-2 text-4xl font-bold">£249.99</p>
                <p className="mt-2 font-semibold">160-point pre-purchase inspection</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  An in-depth mechanical inspection of the relevant engine and drivetrain, brakes, steering, suspension and diagnostics. Includes road test, vehicle history, a clear video review, photo evidence and personal buying guidance.
                </p>
                <Link href="/book?package=standard" className="mt-4 inline-flex min-h-11 items-center font-bold text-primary hover:underline">
                  Book Standard <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-3xl border-2 border-primary/30 bg-white p-6 shadow-sm">
                <p className="text-sm font-bold text-primary">Premium Inspection</p>
                <p className="mt-2 text-4xl font-bold">£299.99</p>
                <p className="mt-2 font-semibold">260-point pre-purchase inspection</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Everything in Standard, including the video review, plus underbody checks, deeper condition checks, paint-depth readings, an extended road test, available auction, salvage and previous advert searches, and checks for indicators of undisclosed motor trading. Subject to available records, seller cooperation and road-test permission.
                </p>
                <Link href="/book?package=premium" className="mt-4 inline-flex min-h-11 items-center font-bold text-primary hover:underline">
                  Book Premium <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </div>
            </div>

            {ev && <div className="mt-4 rounded-2xl border border-primary/20 bg-primary/5 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-3">
                  <BatteryCharging className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-bold">Buying an electric or plug-in hybrid car in {area.name}?</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Add a CARA Approved® Autel EV Battery State of Health report to either inspection for £49.99, or book the battery check on its own for £149.99. It isn&apos;t included in Standard or Premium.
                    </p>
                  </div>
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="text-2xl font-bold">+£49.99</p>
                  <Link href="/ev-battery-health-check" className="-my-3.5 inline-block py-3.5 text-sm font-bold text-primary hover:underline">
                    EV battery details
                  </Link>
                </div>
              </div>
            </div>}

            <details className="group mt-4 overflow-hidden rounded-2xl border border-border bg-white">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-bold text-primary [&::-webkit-details-marker]:hidden">
                Compare what&apos;s included
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-border bg-slate-50 p-3 sm:p-4">
                <WhatsIncluded place={inspector ? area.name : undefined} within24={Boolean(inspector)} ev={ev} />
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl font-bold">What happens after you book?</h2>
            <div className="mt-7 space-y-3">
              {[
                ["1", "Choose a package and appointment", "Book online, pick a time and tell me where the car is."],
                ...(inspector
                  ? [
                      ["2", "We come to the car", `At the dealer or the seller's house, anywhere in ${area.name}, for the same price.`],
                      ["3", "The car is inspected and driven", "The physical checks, the diagnostic scan, the history check and a road test, with every point photographed at the car."],
                      ["4", "Understand before you decide", "You get the video, photos and report within 24 hours, and I go through what was found so you can decide."],
                    ]
                  : [
                      ["2", "I come to the car", `At the dealer or the seller's house, anywhere in ${area.name}, for the same price.`],
                      ["3", "I inspect it and drive it", "The physical checks, the diagnostic scan, the history check and a road test, and I film the video at the car."],
                      ["4", "Understand before you decide", "You get the video, photos and report the same day, and we go through what I found so you can decide."],
                    ]),
              ].map(([number, title, text]) => (
                <div key={number} className="flex gap-4 rounded-2xl border border-border bg-white p-4 sm:p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{number}</span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The customer reviews, with a vehicle photo beside each, above the questions (Henry, 30 November 2026: on every
          localised page). Same window as on the home page. */}
      <section className="border-t bg-white py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Reviews placement="page" />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/sample-report" className="group rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md">
                <FileText className="h-7 w-7 text-primary" />
                <h2 className="mt-4 text-xl font-bold">See a sample inspection report</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">See the level of detail, findings and checklist before you book.</p>
                <span className="mt-4 inline-flex items-center font-bold text-primary">View sample report <ArrowRight className="ml-2 h-4 w-4" /></span>
              </Link>

              {ev ? (
                <Link href="/ev-battery-health-check" className="group rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md">
                  <BatteryCharging className="h-7 w-7 text-primary" />
                  <h2 className="mt-4 text-xl font-bold">EV battery health checks</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">What the State of Health assessment checks on compatible electric and plug-in hybrid cars.</p>
                  <span className="mt-4 inline-flex items-center font-bold text-primary">EV battery health <ArrowRight className="ml-2 h-4 w-4" /></span>
                </Link>
              ) : (
                <Link href="/what-we-inspect" className="group rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md">
                  <ClipboardList className="h-7 w-7 text-primary" />
                  <h2 className="mt-4 text-xl font-bold">Every point we inspect</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">The full checklist, point by point, so you can see what Standard and Premium cover.</p>
                  <span className="mt-4 inline-flex items-center font-bold text-primary">What we inspect <ArrowRight className="ml-2 h-4 w-4" /></span>
                </Link>
              )}
            </div>

            <h2 className="mt-10 text-3xl font-bold">Questions people ask me</h2>
            <div className="mt-5 space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="group rounded-2xl border bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-bold sm:p-5 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="-mt-1 px-4 pb-4 text-sm leading-relaxed text-muted-foreground sm:-mt-2 sm:px-5 sm:pb-5">{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Page last checked {formatUpdated(area.updated)} by Henry, {BRAND}.</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-10 sm:py-14">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold">Nearby areas we cover</h2>
              <AreaMap highlight={area.slug} className="mt-5" />
              <div className="mt-6 flex flex-wrap gap-2">
                {related.map((other) => (
                  <Link
                    key={other.slug}
                    href={areaPath(other)}
                    className="inline-flex min-h-11 items-center rounded-full border border-primary/30 bg-white px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary/5"
                  >
                    {other.name}
                  </Link>
                ))}
                <Link
                  href="/#areas"
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold transition hover:bg-muted/30"
                >
                  All areas we cover
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <ReviewsSlider className="bg-slate-50" />

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl border border-primary/15 bg-primary/5 p-7 text-center sm:p-10">
            <ShieldCheck className="mx-auto h-9 w-9 text-emerald-600" />
            <h2 className="mt-4 text-3xl font-bold">Inspect it before you buy it.</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Independent pre-purchase vehicle inspections in {area.name} from £249.99.</p>
            <Link href="/book" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary/90">
              Book an Inspection <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
