"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react"
import { reviews } from "@/lib/reviews"
import { FullReviewButton } from "@/components/full-review-button"

const AUTO_MS = 8000

// "What our customers say about us": every real review, one card at a time with a vehicle photo beside it, in a
// carousel that moves on by itself every 8 seconds. It stops while a mouse, a finger or the keyboard is on it, has
// a pause button, can be swiped or scrolled sideways by hand, and stays still for anyone who has asked their
// device for less motion. The words and the photos are in lib/reviews.ts. Rendered inside the hero: the right-hand
// column on a laptop, full width under the hero on a phone or tablet (photo above the words on a phone, beside
// them from a tablet up, with the next card peeking in on the right as a hint to swipe).
export function Reviews() {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const [inView, setInView] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const count = reviews.length

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduceMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  // Only move on by itself while the carousel is on screen.
  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback(
    (to: number, instant = false) => {
      const track = trackRef.current
      const slide = track?.children[to] as HTMLElement | undefined
      if (!track || !slide) return
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0
      track.scrollTo({ left: slide.offsetLeft - pad, behavior: instant || reduceMotion ? "auto" : "smooth" })
    },
    [reduceMotion],
  )

  const step = useCallback(
    (by: 1 | -1) => {
      const to = (index + by + count) % count
      goTo(to, Math.abs(to - index) > 1)
    },
    [count, goTo, index],
  )

  // Work out which card is showing from how far the strip has been scrolled, whether by a button, a swipe or the wheel.
  const onScroll = () => {
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const track = trackRef.current
      if (!track) return
      const slides = Array.from(track.children) as HTMLElement[]
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0
      let nearest = 0
      let nearestGap = Infinity
      slides.forEach((slide, i) => {
        const gap = Math.abs(slide.offsetLeft - pad - track.scrollLeft)
        if (gap < nearestGap) {
          nearest = i
          nearestGap = gap
        }
      })
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) nearest = slides.length - 1
      setIndex(nearest)
    })
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // The timer starts again after every card, however it was reached, so each one gets its full 8 seconds.
  useEffect(() => {
    if (!playing || held || !inView || reduceMotion) return
    const timer = window.setTimeout(() => goTo((index + 1) % count, index === count - 1), AUTO_MS)
    return () => window.clearTimeout(timer)
  }, [count, goTo, held, inView, index, playing, reduceMotion])

  return (
    <div id="reviews" className="mt-12 scroll-mt-20 sm:mt-16 lg:mt-0">
      <h2 className="text-balance text-center text-3xl font-bold sm:text-4xl lg:text-left lg:text-2xl xl:text-3xl">What our customers say about us</h2>

      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
        className="mx-auto mt-8 max-w-5xl sm:mt-10 lg:mt-5"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false)
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1)
          if (e.key === "ArrowRight") step(1)
        }}
      >
        <div
          ref={trackRef}
          onScroll={onScroll}
          aria-live={playing && !held && !reduceMotion ? "off" : "polite"}
          className="relative -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-pl-1 px-1 pb-4 pt-1 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review, i) => (
            <figure
              key={`${review.name}-${i}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className="grid w-[88%] shrink-0 grid-cols-1 grid-rows-[auto_1fr] md:grid-rows-1 snap-start overflow-hidden rounded-3xl border border-primary/15 bg-primary/5 shadow-md md:w-[94%] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:w-full lg:grid-cols-[200px_minmax(0,1fr)] lg:rounded-2xl"
            >
              <div className="relative aspect-[4/3] bg-white md:aspect-auto md:min-h-[300px] lg:min-h-[260px]">
                <Image
                  src={review.photo.src}
                  alt={review.photo.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 768px) 40vw, 88vw"
                  className="object-cover"
                  style={{ objectPosition: review.photo.position ?? "center" }}
                />
              </div>
              <div className="flex min-w-0 flex-col p-5 sm:p-7 lg:p-5">
                <Quote className="h-8 w-8 text-primary lg:h-6 lg:w-6" aria-hidden="true" />
                <div className="flex flex-1 flex-col justify-center">
                  <blockquote className="mt-3 text-base font-semibold leading-relaxed sm:text-lg lg:mt-2 lg:text-[15px] lg:leading-snug xl:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  {review.full && <FullReviewButton name={review.name} paragraphs={review.full} />}
                </div>
                <figcaption className="pt-3 lg:pt-2">
                  <p className="text-lg font-bold text-primary lg:text-base">{review.name}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-1 flex items-center justify-center gap-3 lg:justify-start">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous review"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <p className="min-w-[4.5rem] text-center text-sm font-semibold text-muted-foreground" aria-hidden="true">
            {index + 1} of {count}
          </p>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next review"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause automatic scrolling" : "Start automatic scrolling"}
              aria-pressed={!playing}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-white text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {playing ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
