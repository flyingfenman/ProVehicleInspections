export type InspectionPhoto = {
  src: string
  /** The car in the photo. */
  car: string
  alt: string
  /** Where to anchor the crop when the photo fills a box of a different shape. */
  position?: string
}

// Henry's own photos from real inspections, each with the Pro Vehicle Inspections plate on the front. Plates on
// other cars in the background are blurred and the phone's location data is stripped. No registrations in alt text.
export const inspectionPhotos = {
  rangeRover: {
    src: "/images/inspections/range-rover-sport-inspection.webp",
    car: "Range Rover Sport",
    alt: "Black Range Rover Sport on ramps with a Pro Vehicle Inspections plate, during a pre-purchase inspection at a dealer",
    position: "70% center",
  },
  grandland: {
    src: "/images/inspections/vauxhall-grandland-inspection.webp",
    car: "Vauxhall Grandland X",
    alt: "White Vauxhall Grandland X on ramps with a Pro Vehicle Inspections plate, at a dealer before its inspection",
    position: "center 55%",
  },
  van: {
    src: "/images/inspections/citroen-relay-van-inspection.webp",
    car: "Citroën Relay van",
    alt: "White Citroën Relay van on ramps with a Pro Vehicle Inspections plate, ready for its inspection",
    position: "60% center",
  },
  grandlandWheel: {
    src: "/images/inspections/vauxhall-grandland-wheel-on-ramps.webp",
    car: "Vauxhall Grandland X",
    alt: "Front wheel of a white Vauxhall Grandland X raised on a black ramp so the underside can be checked",
    position: "center 40%",
  },
  polo: {
    src: "/images/polo-inspection.webp",
    car: "Volkswagen Polo",
    alt: "Black Volkswagen Polo on ramps with the bonnet up and a Pro Vehicle Inspections plate, mid inspection",
    position: "85% center",
  },
  // Sent by Henry on 30 November 2026 for the reviews carousel. Cropped to the car, signs and phone numbers cut out,
  // plates on other cars and dealer price stickers blurred, location data stripped.
  hyundaiTucson: {
    src: "/images/reviews/hyundai-tucson.webp",
    car: "Hyundai Tucson",
    alt: "Dark blue Hyundai Tucson on a ramp with a Pro Vehicle Inspections plate on the front, before its inspection",
    position: "65% center",
  },
  lexusIs200: {
    src: "/images/reviews/lexus-is200.webp",
    car: "Lexus IS200",
    alt: "Silver Lexus IS200 seen from behind on a ramp with a Pro Vehicle Inspections plate on the boot, before its inspection",
    position: "35% center",
  },
  citroenC5Aircross: {
    src: "/images/reviews/citroen-c5-aircross.webp",
    car: "Citroën C5 Aircross",
    alt: "Grey Citroën C5 Aircross on a ramp with a Pro Vehicle Inspections plate on the front, before its inspection",
    position: "70% center",
  },
  miniJcw: {
    src: "/images/reviews/mini-john-cooper-works.webp",
    car: "Mini John Cooper Works",
    alt: "Red Mini John Cooper Works on a ramp with a Pro Vehicle Inspections plate on the front, before its inspection",
    position: "68% center",
  },
  mazdaCx5: {
    src: "/images/reviews/mazda-cx-5.webp",
    car: "Mazda CX-5",
    alt: "Red Mazda CX-5 on a ramp with a Pro Vehicle Inspections plate on the front, before its inspection",
    position: "60% center",
  },
  audiRs4: {
    src: "/images/reviews/audi-rs4-avant.webp",
    car: "Audi RS4 Avant",
    alt: "Grey Audi RS4 Avant seen from the front with a Pro Vehicle Inspections plate on the bumper and ramps beside it",
    position: "center",
  },
  vwTouran: {
    src: "/images/reviews/vw-touran.webp",
    car: "Volkswagen Touran",
    alt: "Blue Volkswagen Touran with a roof box on a ramp with a Pro Vehicle Inspections plate on the front, before its inspection",
    position: "65% center",
  },
  polestar2: {
    src: "/images/reviews/polestar-2.webp",
    car: "Polestar 2",
    alt: "Black Polestar 2 on a ramp with a Pro Vehicle Inspections plate on the front, before its inspection",
    position: "45% center",
  },
  // Dave's own car (his review), photographed at the dealer before its inspection.
  discovery: {
    src: "/images/testimonials/dave-land-rover-discovery.jpg",
    car: "Land Rover Discovery",
    alt: "72-plate Land Rover Discovery on ramps during its Premium inspection at a prestige car dealer in Wickford, Essex",
    position: "center 60%",
  },
} satisfies Record<string, InspectionPhoto>
