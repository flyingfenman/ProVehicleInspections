import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import { guidePath } from "@/lib/guides"
import { questionsToAsk } from "@/lib/guides/questions-to-ask"
import { SITE } from "./site"

// The questions customers ask most, with short answers. They are always open and are also the page's
// FAQ markup, so this is exactly what visitors see. Buyers now arrive with a list of questions an AI assistant
// told them to ask (qualifications, insurance, the scan tool, cold start, the underside), and the assistant
// reads this page before it recommends us, so those answers are here. The full list is the guide linked below.
const faqs = [
  {
    question: "How much does a car inspection cost?",
    answer:
      "Standard is £249.99 (160 points) and Premium is £299.99 (260 points). For electric and plug-in hybrid cars you can add the battery report for £49.99, or book the battery check on its own for £149.99. The price is the same anywhere we cover, with no call-out or mileage charge.",
  },
  {
    question: "Is the inspector qualified and insured?",
    answer:
      "Yes. Henry holds a Level 3 Extended Diploma in Engineering and grew up in the motor trade. We carry motor trade insurance, which covers the road test, along with public liability and professional indemnity insurance.",
  },
  {
    question: "Is a history check, like an HPI check, included?",
    answer:
      "Yes, in both. We check for outstanding finance, insurance write-offs, theft and mileage. Premium goes further with seller and logbook checks and searches of auction, salvage and previous advert records.",
  },
  {
    question: "Which diagnostic tool do you use, and do I get every fault code?",
    answer:
      "An Autel diagnostic tablet on every car, with VCDS as well on Volkswagen group cars. It scans every system it can reach, not only the engine, and the report lists each system and every fault code with what it means.",
  },
  {
    question: "Do you start the car from cold and road test it?",
    answer:
      "Yes. Ask the seller not to run the car before we arrive, so we hear its first start of the day. Every inspection includes a road test where the seller allows it, covered by our motor trade insurance, and it is longer in Premium.",
  },
  {
    question: "What does Premium add to the Standard inspection?",
    answer:
      "A deeper 260-point inspection. We bring our own ramps to check underneath the car for damage, corrosion and leaks, and take paint-depth readings to find filler and resprays. You also get repair-cost guidance and an action plan, an extended road test and the extra research above. Searches depend on the records available.",
  },
  {
    question: "Does Premium include the EV battery State of Health report?",
    answer:
      "No. The battery report is an optional £49.99 extra with either inspection, so Standard is £299.98 with it and Premium is £349.98. Electric and hybrid fault checks are already included in both.",
  },
  {
    question: "Do you come to the car, and which areas do you cover?",
    answer: `Yes, wherever the car is: a dealer, a private seller's address or your own home. We cover ${SITE.serves}.`,
  },
]

export function InspectionsFAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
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
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-6xl text-center">
          <Link href={guidePath(questionsToAsk)} className="inline-flex min-h-11 items-center gap-1.5 text-lg font-bold text-primary hover:underline">
            More questions to ask an inspector, with our answers <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        </p>

        <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border sm:flex-row sm:p-6">
          <p className="text-lg font-bold">Something else you want to know? Ask Henry directly.</p>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-lg font-bold text-white transition hover:bg-[#1da851]">
            <MessageCircle className="h-5 w-5" /> Message Henry
          </a>
        </div>
      </div>
    </section>
  )
}
