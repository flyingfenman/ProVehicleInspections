import { testimonials } from "@/lib/testimonials"
import { inspectionPhotos, type InspectionPhoto } from "@/lib/inspection-photos"

export type Review = {
  name: string
  /** What the customer said, word for word (an ellipsis marks a cut). */
  quote: string
  /** The whole review, word for word, one string per paragraph, when the quote above is cut. */
  full?: string[]
  /** A vehicle photo shown beside the review in the scrolling window at the top of the home page. */
  photo: InspectionPhoto
}

const fromTestimonial = (name: string, photo: InspectionPhoto): Review => {
  const t = testimonials.find((x) => x.name === name)
  if (!t) throw new Error(`No testimonial for ${name}`)
  return { name: t.name, quote: t.quote, full: t.fullReview, photo }
}

// Every real customer review we have: the scrolling window at the top of the home page (a vehicle photo beside
// each review) and the sliding reviews strip near the bottom of the pages both read this list, in this order. Never
// invent or reword one: add a new review here only when a customer has actually written it. Long reviews are cut
// with an ellipsis so every card stays a similar size; the words that are shown are exactly the customer's, and
// "Read the full review" opens the whole thing.
//
// Every review has a vehicle photo (Henry, 30 November 2026). Where the customer's own car, or the same model, has
// a photo in lib/inspection-photos.ts it is used: Jen and Toby and Olivia (Range Rover Sport) and Dave (Land Rover
// Discovery). The rest have another of Henry's inspection photos until he says whose car is whose: change the
// `photo` line and nothing else. Never put a caption naming the car on a review (Henry removed those).
export const reviews: Review[] = [
  // The order here is the order the cards run down the window: the strongest reviews first, then the rest.
  {
    // Jen's Range Rover Sport, Grays. Henry: "the nicest review I received".
    name: "Jen",
    quote:
      "Exceptional service from Henry at Pro Vehicle! From start to finish, the experience was seamless. … he went the extra mile to fit me in at short notice. I was blown away by how detailed and thorough the report is (this guy knows his stuff!) and gave me much needed assurance in purchasing my car.",
    full: [
      "Exceptional service from Henry at Pro Vehicle! From start to finish, the experience was seamless. Henry was knowledgeable, approachable and highly professional, making the entire process straightforward and stress-free.",
      "His communication was excellent, his attention to detail impressive, and he went the extra mile to fit me in at short notice. I was blown away by how detailed and thorough the report is (this guy knows his stuff!) and gave me much needed assurance in purchasing my car.",
      "A first-class experience from beginning to end. I wouldn’t hesitate to recommend Henry and Pro Vehicle. Five stars, thoroughly deserved!",
    ],
    photo: inspectionPhotos.rangeRover,
  },
  fromTestimonial("Lina", inspectionPhotos.grandland),
  {
    name: "Erik",
    quote:
      "I can’t recommend Henry highly enough! He was professional, honest, thorough and incredibly helpful throughout the whole process. … His inspection gave me peace of mind and potentially saved me from making the wrong purchase. …",
    full: [
      "I can’t recommend Henry highly enough! He was professional, honest, thorough and incredibly helpful throughout the whole process. He took the time to explain everything clearly and helped me make an informed decision before buying a car.",
      "His inspection gave me peace of mind and potentially saved me from making the wrong purchase. What impressed me most was his honesty, kindness and genuine willingness to help. He never made me feel rushed or pressured, and he was happy to answer my questions.",
      "It’s rare to find someone who genuinely cares about their customers rather than just doing a job. I’m very grateful for his help and would absolutely recommend Henry to anyone looking for an independent car inspection.",
      "Thank you, Henry, for your excellent service and support! 😊",
    ],
    photo: inspectionPhotos.miniJcw,
  },
  {
    // Toby and Olivia's Range Rover Sport, Watford. The line about their rights under the Consumer Rights Act is left
    // out of the card (it is in the full review, as they wrote it).
    name: "Toby and Olivia",
    quote:
      "We HIGHLY recommend Henry and Pro Vehicle Inspections for his independent car inspection service. … He identified a few issues worth negotiating on which allowed us to make a saving on the cost of the car that covered the costs of Henry’s time. …",
    full: [
      "We HIGHLY recommend Henry and Pro Vehicle Inspections for his independent car inspection service.",
      "Henry took great care of us whilst we considered purchasing a Range Rover Sport in Watford. Henry arrived on time and provided us with the best customer service we’ve experienced from an independent professional.",
      "He was extremely knowledgeable, took great care in the thoroughness of his inspection and explained everything he found in layman’s terms. He identified a few issues worth negotiating on which allowed us to make a saving on the cost of the car that covered the costs of Henry’s time. Henry took the time to explain our rights under the Consumer Rights policy/act which gave us more confidence in proceeding with the purchase.",
      "A true professional and well worth your consideration if you can book in with him as I suspect he’s going to be very busy!",
      "Henry, thank you from Toby and Olivia!",
    ],
    photo: inspectionPhotos.rangeRover,
  },
  {
    name: "André",
    quote:
      "Henry inspected a Volkswagen e-Golf I was considering purchasing and identified some substantial faults, including the heating not working. … I’m incredibly grateful that he picked it up and made me aware of the issues before I committed to buying the car. …",
    full: [
      "Henry inspected a Volkswagen e-Golf I was considering purchasing and identified some substantial faults, including the heating not working. On a 30-degree day, this is something I probably wouldn’t have thought to test myself, so I’m incredibly grateful that he picked it up and made me aware of the issues before I committed to buying the car.",
      "He then went on to inspect another vehicle for me, which I ultimately purchased, and provided excellent advice that gave me real confidence in my decision.",
    ],
    photo: inspectionPhotos.citroenC5Aircross,
  },
  {
    name: "Johnathan",
    quote:
      "We were looking to purchase a used car from a dealership in Peterborough. We wanted a second opinion and booked a premium inspection with an EV battery health check. The service from Henry was excellent. … Highly recommended.",
    full: [
      "We were looking to purchase a used car from a dealership in Peterborough. We wanted a second opinion and booked a premium inspection with an EV battery health check. The service from Henry was excellent. The report was full of information and he talked it through with us until we understood and were happy to go ahead with the purchase. Highly recommended.",
    ],
    photo: inspectionPhotos.polestar2,
  },
  {
    // Also posted on the Epping Car Buyer Google profile as "H", 21 October 2026. The card leaves out her line about
    // the £199 inspection (Henry, 30 November 2026: the home page shows today's prices beside the reviews); the full
    // review has every word.
    name: "Helen",
    quote:
      "I can’t recommend Henry highly enough. He was incredibly thorough and took the time to explain everything clearly, including both the positives and the negatives of the car rather than just giving me a list of faults. … He was friendly, honest and clearly very knowledgeable. …",
    full: [
      "I can’t recommend Henry highly enough. He was incredibly thorough and took the time to explain everything clearly, including both the positives and the negatives of the car rather than just giving me a list of faults. I really appreciated that, because it gave me a much more balanced idea of what I was actually buying.",
      "He checked the car properly, talked me through what would likely need doing over the next year, what was minor, and what genuinely mattered. He also reassured me about the things that were good about the car, which helped me make a sensible decision rather than just worrying about every little issue.",
      "He was friendly, honest and clearly very knowledgeable. I genuinely feel the £199 inspection was some of the best money I’ve ever spent. It gave me the confidence to walk away from paying too much initially and then negotiate a better price, and I now feel much more informed about the car I’ve bought.",
      "I would absolutely use him again and would recommend him to anyone buying a used car.",
    ],
    photo: inspectionPhotos.mazdaCx5,
  },
  fromTestimonial("Dave", inspectionPhotos.discovery),
  {
    // Google review pasted 30 November 2026 with no name on it.
    name: "A customer",
    quote:
      "Cannot recommend enough. I was taken back by the level of professionalism and the detail of the report from Pro Vehicle Inspections. I will not buy another vehicle without getting an inspection from Henry again. Super service!",
    photo: inspectionPhotos.audiRs4,
  },
  {
    // The card leaves out the line about the wheel being removed: the website does not promise that (Henry's
    // mechanical scope). The full review has every word.
    name: "Dan",
    quote:
      "Inspection was carried out extremely thoroughly … the inspector went above and beyond and took alot of time to find the route cause of the problem, as well as submitting me a thorough report with alot of detail and photos and videos that I can use if needed.",
    full: [
      "Inspection was carried out extremely thoroughly, the inspection needed the wheel to be removed to get to the suspected part on the car, the inspector went above and beyond and took alot of time to find the route cause of the problem, as well as submitting me a thorough report with alot of detail and photos and videos that I can use if needed.",
    ],
    photo: inspectionPhotos.polo,
  },
  {
    name: "Sarah",
    quote:
      "I had a vehicle inspection done in London for a 2014 transit. It was so thorough I was very impressed and thankful as this looked like a van I would buy but it would have cost me a fortune. Henry’s communication was excellent. Great communication. Excellent report. Will 100% use again. Thank you 😊",
    photo: inspectionPhotos.van,
  },
  {
    name: "Flora",
    quote:
      "I had a great experience with Pro Vehicle Inspections. The process was quick, transparent, and stress free from start to finish. Henry was very knowledgeable, answered all of my questions.",
    photo: inspectionPhotos.hyundaiTucson,
  },
  {
    name: "Stuart",
    quote: "Trustworthy and a pleasure to deal with. Will be recommending to friends and family and anyone else who wants to listen.",
    photo: inspectionPhotos.lexusIs200,
  },
  {
    name: "Dan",
    quote: "Really helpful, couldn’t recommend enough.",
    photo: inspectionPhotos.vwTouran,
  },
]
