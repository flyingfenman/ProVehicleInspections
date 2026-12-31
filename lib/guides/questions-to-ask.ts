import type { Guide } from "./types"

// The questions buyers send us before they book (many arrive as a list an AI assistant has told them to ask), each with
// our own answer. Every answer here is something the inspection and the report actually do: check it against the
// report before changing one.
export const questionsToAsk: Guide = {
  slug: "what-to-ask-a-car-inspector-before-you-book",
  question: "What should you ask a car inspector before you book?",
  title: "What to Ask a Car Inspector Before You Book, With Our Answers",
  description:
    "The questions worth asking any car inspector before you book, each with our own answer: qualifications and insurance, the diagnostic tool and fault codes, cold start and road test, the underside, paint depth, the report and the total price.",
  published: "2026-12-01",
  updated: "2026-12-01",
  answer:
    "Ask who will inspect the car and whether they are qualified and insured, which diagnostic tool they use and whether you see every fault code, whether the car is started from cold and road tested, whether anyone gets underneath it, what the report contains and what the total price is. Those questions separate a proper inspection from a quick look. Here is each one with our own answer.",
  blocks: [
    { type: "h2", text: "Who you are dealing with" },
    {
      type: "qa",
      question: "Who inspects the car, and are they qualified?",
      answer:
        "Henry, who owns Pro Vehicle Inspections. He holds a Level 3 Extended Diploma in Engineering and grew up in the motor trade. The reviews and [the sample report](/sample-report) show the standard of the work.",
    },
    {
      type: "qa",
      question: "Are you insured?",
      answer:
        "Yes. We carry motor trade insurance, which covers the road test, along with public liability and professional indemnity insurance.",
    },
    {
      type: "qa",
      question: "Are you independent of the seller?",
      answer:
        "Yes. You book us and you pay us, and nobody else does. We take nothing from the seller or the dealer and earn nothing from the sale, so if the car is good we say so, and if it is not we say that too.",
    },
    { type: "h2", text: "The diagnostic scan" },
    {
      type: "qa",
      question: "Which diagnostic tool do you use?",
      answer:
        "An Autel diagnostic tablet on every car, with VCDS as well on Volkswagen group cars such as Audi, Seat and Skoda, and Autocom when a car needs it. A basic code reader only talks to the engine. Ours scan every system they can reach, including the gearbox, ABS, airbags, steering and, on a hybrid or electric car, the high-voltage systems.",
    },
    {
      type: "qa",
      question: "Will I see every fault code, or only a summary?",
      answer:
        "Every one. The report lists each system that was scanned and every code it held, with its status, and explains in plain English the ones that matter. [The sample report](/sample-report) shows a real scan of 48 systems on a Range Rover Sport.",
    },
    {
      type: "qa",
      question: "Can you tell if the fault codes were cleared before you arrived?",
      answer:
        "Often, yes. Where the car reports it, the scan shows the distance driven since the codes were last cleared and whether its emissions self-checks have finished running. If the fault memory looks freshly cleared, the report says so, so you know how much to read into a clean scan.",
    },
    {
      type: "qa",
      question: "Do you read live data?",
      answer:
        "In a Premium inspection, yes, where the car provides it: engine, fuelling, gearbox and charging readings, such as the soot load in a diesel particulate filter or the misfire counts on a petrol engine.",
    },
    { type: "h2", text: "At the car" },
    {
      type: "qa",
      question: "Do you start the engine from cold?",
      answer:
        "Yes, whenever the car has not been run before we arrive. The fluids are checked first, then we listen to the first start, the idle and the exhaust. Ask the seller to leave the car unstarted that day, because a warm engine hides noises a cold one makes.",
    },
    {
      type: "qa",
      question: "Do you road test it?",
      answer:
        "Yes, in both inspections, where the seller agrees and the car can legally be driven on the road. The road test is covered by our motor trade insurance. It follows the cold start, so the car is driven as it warms up, and it is longer in a Premium.",
    },
    {
      type: "qa",
      question: "Do you get underneath the car?",
      answer:
        "In a Premium inspection, yes. We bring our own ramps, so the underside is checked from underneath for damage, corrosion and leaks: the subframes, sills, floor, brake pipes, exhaust and driveshafts, as far as access allows. The Standard inspection does not include underbody checks.",
    },
    {
      type: "qa",
      question: "Do you measure paint depth?",
      answer:
        "In a Premium inspection, yes, on the suitable painted panels. Factory paint reads in a narrow band, so a panel that has been filled or resprayed stands out, and what we find goes in the report with photographs.",
    },
    {
      type: "qa",
      question: "Do you check the tyres and brakes?",
      answer:
        "Yes. Tread depth and condition on each tyre, uneven wear and whether the tyres match, and the brake discs and pads as far as they can be seen through the wheels.",
    },
    {
      type: "qa",
      question: "Do you check the keys and the paperwork?",
      answer:
        "The keys are counted and tested on every inspection. Ask the seller to have the V5C and any service history ready at the car. Premium adds seller and logbook checks where the documents are available.",
    },
    {
      type: "qa",
      question: "What can an inspection not tell me?",
      answer:
        "Anything that needs the car taken apart. Everything is checked with the car in one piece: the engine and gearbox stay sealed and no trim comes off, so there is no compression test and no view inside the engine. We listen to it from cold, read the codes and data that point to a problem, and the report says plainly what could not be checked. An inspection records the car's condition on the day, not what happens afterwards.",
    },
    { type: "h2", text: "The report and the price" },
    {
      type: "qa",
      question: "Can I see a sample report before I book?",
      answer:
        "Yes. [The sample report](/sample-report) is a real Premium inspection of a Range Rover Sport, with the full scan, the photos and the findings. There is an [example EV battery report](/ev-battery-health-check/sample-report) as well.",
    },
    {
      type: "qa",
      question: "When do I get the report?",
      answer:
        "Within 24 hours. You get a video of the car with the findings explained, the photos and a written report, and then Henry goes through it with you.",
    },
    {
      type: "qa",
      question: "What is the total price?",
      answer:
        "£249.99 for a Standard inspection and £299.99 for a Premium. The EV battery report is £49.99 on top of either, or £149.99 on its own. That is the whole price anywhere in the area we cover, with no call-out or mileage charge.",
    },
    {
      type: "qa",
      question: "Do I need to be there?",
      answer:
        "No. Most buyers are not. We inspect the car with the seller or dealer, send you the video, photos and report afterwards, and then go through it with you.",
    },
    {
      type: "qa",
      question: "How is the visit arranged with the seller?",
      answer:
        "At a dealer, tell them an independent inspector is coming and we agree the time with them. With a private seller, give us their number and we arrange it with them directly. Either way, ask them to have the keys, the V5C and any service history ready.",
    },
    {
      type: "note",
      text: "[Book a Standard inspection](/book) for £249.99 or [a Premium](/book?package=premium) for £299.99. Something we have not answered here? [Message Henry on WhatsApp](https://wa.me/441992245660).",
    },
  ],
  related: ["what-does-a-pre-purchase-car-inspection-check", "pre-purchase-car-inspection-cost-uk", "aa-vs-rac-vs-independent-car-inspection"],
  areas: ["vehicle-inspection-london", "pre-purchase-car-inspection-essex"],
}
