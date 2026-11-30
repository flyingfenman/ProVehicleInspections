"use client"

import Image from "next/image"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { ChevronsDown, Quote } from "lucide-react"
import { reviews } from "@/lib/reviews"
import { FullReviewButton } from "@/components/full-review-button"

// "What our customers say about us": every real review, each with a vehicle photo beside it, in a window that shows
// two and a half cards at a time. The half card is the hint: scroll down inside the window (wheel, trackpad, finger
// or the arrow keys) to read them all. Nothing moves by itself. The words and photos are in lib/reviews.ts.
// Rendered inside the hero: the right-hand column on a laptop, full width under the hero on a tablet (photo beside
// the words) and a phone (photo above the words, so the window is capped to a share of the screen and shows less).
export function Reviews() {
  const listRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const count = reviews.length

  // Make the window exactly as tall as the first two cards, the gap between them and half of the third, whatever the
  // card heights are at this screen width.
  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const cards = Array.from(list.children).slice(0, 3) as HTMLElement[]
    const measure = () => {
      if (cards.length < 3) return
      const style = getComputedStyle(list)
      const gap = parseFloat(style.rowGap) || 0
      const top = parseFloat(style.paddingTop) || 0
      const wanted = top + cards[0].offsetHeight + cards[1].offsetHeight + cards[2].offsetHeight / 2 + gap * 2
      // On a phone a card is as tall as the screen, so the window is capped to most of the screen and leaves room to
      // scroll past it. On a laptop or tablet it is always the full two and a half cards.
      const phone = !window.matchMedia("(min-width: 768px)").matches
      const cap = phone ? window.innerHeight * 0.8 : Infinity
      setHeight(Math.round(Math.min(wanted, cap)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    cards.forEach((card) => observer.observe(card))
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  const onScroll = useCallback(() => {
    const list = listRef.current
    if (!list) return
    setAtStart(list.scrollTop <= 4)
    setAtEnd(list.scrollTop + list.clientHeight >= list.scrollHeight - 4)
  }, [])

  useEffect(onScroll, [onScroll, height])

  return (
    <div id="reviews" className="mt-12 scroll-mt-20 sm:mt-16 lg:mt-0">
      <h2 className="text-balance text-center text-3xl font-bold sm:text-4xl lg:text-left lg:text-2xl xl:text-3xl">What our customers say about us</h2>

      <div className="relative mx-auto mt-8 max-w-5xl sm:mt-10 lg:mt-5">
        <div
          ref={listRef}
          onScroll={onScroll}
          role="region"
          aria-label={`Customer reviews, ${count} in all: scroll down to read them`}
          tabIndex={0}
          style={height ? { height } : undefined}
          className="flex h-[70svh] flex-col gap-4 overflow-y-auto overscroll-y-auto rounded-3xl px-1 pb-1 pt-1 [scrollbar-color:var(--primary)_transparent] [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:gap-5 lg:h-[680px] lg:gap-4 lg:rounded-2xl"
        >
          {reviews.map((review, i) => (
            <figure
              key={`${review.name}-${i}`}
              className="grid shrink-0 grid-cols-1 overflow-hidden rounded-3xl border border-primary/15 bg-primary/5 shadow-md md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[160px_minmax(0,1fr)] lg:rounded-2xl xl:grid-cols-[200px_minmax(0,1fr)]"
            >
              <div className="relative aspect-[16/10] bg-primary/5 md:aspect-auto md:min-h-[280px] lg:min-h-[150px]">
                <Image
                  src={review.photo.src}
                  alt={review.photo.alt}
                  fill
                  priority={i < 2}
                  sizes="(min-width: 1280px) 200px, (min-width: 1024px) 160px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: review.photo.position ?? "center" }}
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-4 sm:p-7 lg:p-3.5 xl:p-4">
                <Quote className="h-8 w-8 text-primary lg:h-5 lg:w-5" aria-hidden="true" />
                <blockquote className="mt-2 text-[15px] font-semibold leading-snug sm:mt-3 sm:text-lg sm:leading-relaxed lg:mt-1.5 lg:text-sm lg:leading-snug">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                {review.full && <FullReviewButton name={review.name} paragraphs={review.full} />}
                <figcaption className="mt-3 lg:mt-1.5">
                  <p className="text-lg font-bold text-primary lg:text-base">{review.name}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        {/* Soft edges: the card that is cut off at the bottom fades out, which says there is more to scroll to. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-8 rounded-t-3xl bg-gradient-to-b from-white to-transparent transition-opacity duration-200 lg:rounded-t-2xl ${atStart ? "opacity-0" : "opacity-100"}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-14 rounded-b-3xl bg-gradient-to-t from-white to-transparent transition-opacity duration-200 lg:rounded-b-2xl ${atEnd ? "opacity-0" : "opacity-100"}`}
        />
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-primary lg:justify-start">
        <ChevronsDown className="h-5 w-5" aria-hidden="true" />
        Scroll to read all {count} reviews
      </p>
    </div>
  )
}
