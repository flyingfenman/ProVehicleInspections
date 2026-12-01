import Link from "next/link"
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react"
import { guidePath } from "@/lib/guides"
import { questionsToAsk } from "@/lib/guides/questions-to-ask"
import { SITE } from "./site"

// The questions customers ask most. Six cards, the size the section has always been (Henry, 1 December 2026: more
// cards "takes up way too much room"): each card shows a short answer, and its Read more button brings out that
// card's own detail. Buyers now arrive with a list of questions an AI assistant told them to ask (qualifications,
// insurance, the scan tool, cold start, the underside), and the assistant reads this page before it recommends us.
// The detail is in the page whether or not it is opened, so it is read either way, and the FAQ markup carries the
// short answer and the detail together. Keep each question to one line and each short answer to two lines on a
// laptop: measured on 1 December 2026 the closed section is then no taller than the six cards it replaced.
type Faq = { question: string; answer: string; more: string; link?: { href: string; label: string } }

const faqs: Faq[] = [
  {
    question: "How much does a car inspection cost?",
    answer: "Standard is £249.99 (160 points) and Premium is £299.99 (260 points), with no call-out or mileage charge.",
    more: "The price is the same anywhere we cover. For electric and plug-in hybrid cars you can add the battery report for £49.99, so Standard is £299.98 with it and Premium is £349.98, or book the battery check on its own for £149.99. The battery report is not included in Premium.",
  },
  {
    question: "Is the inspector qualified and insured?",
    answer:
      "Yes. Henry holds a Level 3 Extended Diploma in Engineering, and we carry motor trade, public liability and professional indemnity insurance.",
    more: "Henry grew up in the motor trade. The road test is covered by our motor trade insurance. We are independent of the seller: you book and pay us, and we earn nothing from the sale.",
    link: { href: guidePath(questionsToAsk), label: "More questions to ask an inspector, with our answers" },
  },
  {
    question: "Is a history check, like an HPI check, included?",
    answer: "Yes, in both. We check for outstanding finance, insurance write-offs, theft and mileage.",
    more: "Premium goes further with seller and logbook checks and searches of auction, salvage and previous advert records. Searches depend on the records available.",
  },
  {
    question: "Which diagnostic tool do you use?",
    answer:
      "An Autel diagnostic tablet on every car, with VCDS on Volkswagen group cars and Autocom when a car needs it. The report lists every fault code.",
    more: "The scan covers every system the tool can reach, not only the engine, including the gearbox, ABS and airbags. Where the car reports it, we note the distance driven since the codes were last cleared. Premium adds live data, such as the soot load in a diesel particulate filter.",
    link: { href: "/sample-report", label: "See a real scan in the sample report" },
  },
  {
    question: "Do you come to the car and road test it?",
    answer:
      "Yes. We come to the car wherever it is, at a dealer, a private seller's address or your own home, and road test it where the seller allows.",
    more: `We cover ${SITE.serves}. Ask the seller not to run the car before we arrive, so we hear its first start of the day. The road test is covered by our motor trade insurance and is longer in Premium.`,
  },
  {
    question: "What does Premium add to the Standard inspection?",
    answer: "A deeper 260-point inspection with underbody checks, paint-depth readings, repair-cost guidance and an action plan.",
    more: "We bring our own ramps to check underneath the car for damage, corrosion and leaks, and take paint-depth readings to find filler and resprays. You also get an extended road test and the extra history searches. The EV battery report is a separate £49.99 extra with either inspection, and electric and hybrid fault checks are already included in both.",
  },
]

export function InspectionsFAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: `${faq.answer} ${faq.more}` },
    })),
  }

  return (
    <section className="border-t bg-white py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} suppressHydrationWarning />
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Questions</p>
          <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">What buyers ask us most</h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-lg font-bold leading-snug sm:text-xl">{faq.question}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{faq.answer}</p>
              {/* A details element, so the button works before any script has loaded and the detail is in the page for
                  search engines and AI assistants even while it is closed. */}
              <details className="group mt-3">
                <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read more</span>
                  <span className="hidden group-open:inline">Show less</span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">{faq.more}</p>
                {faq.link && (
                  <Link href={faq.link.href} className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold text-primary hover:underline">
                    {faq.link.label} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </details>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border sm:flex-row sm:p-6">
          <p className="text-lg font-bold">Something else you want to know? Ask Henry directly.</p>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-lg font-bold text-white transition hover:bg-[#1da851]">
            <MessageCircle className="h-5 w-5" /> Message Henry
          </a>
        </div>
      </div>
    </section>
  )
}
