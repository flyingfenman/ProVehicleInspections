"use client"

import Image from "next/image"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { ChevronsDown, ExternalLink, Quote } from "lucide-react"
import { reviews } from "@/lib/reviews"
import { FullReviewButton } from "@/components/full-review-button"
import { SITE } from "./site"

// "What our customers say about us": every real review, each with a vehicle photo beside it, in a window that shows
// two and a half cards at a time. The half card is the hint: scroll down inside the window (wheel, trackpad, finger
// or the arrow keys) to read them all. Nothing moves by itself. The words and photos are in lib/reviews.ts.
// Where it sits (a copy that is not shown is hidden with CSS, and its photos are lazy, so it downloads nothing):
// - "hero": the right-hand column of the home page hero, on a laptop. This is the only compact one (lg: classes).
// - "below-map": the home page on a tablet and a phone (Henry, 30 November 2026), between the map of the areas and
//   "What buyers ask us most", full width.
// - "page": the area pages and the mechanical area pages (every localised page, Henry, 30 November 2026), full width
//   at every screen size, above "Questions people ask me".
// Full width is the photo beside the words on a tablet and a laptop, and above the words on a phone, where the window
// is capped to a share of the screen and shows less.
export function Reviews({ placement = "hero" }: { placement?: "hero" | "below-map" | "page" }) {
  const hero = placement === "hero"
  // Classes that only the compact hero copy has: the other copies are full width at every size.
  const lg = (classes: string) => (hero ? classes : "")
  const listRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  // How wide the window's real scroll bar is (null until measured): the soft edges stop short of it, and when it is 0
  // (a phone, or a browser that hides its bars) the stand-in bar below is shown instead. The thumb of the stand-in
  // bar is a share of the window.
  const [barWidth, setBarWidth] = useState<number | null>(null)
  const [thumb, setThumb] = useState({ top: 0, size: 100 })
  const count = reviews.length

  const onScroll = useCallback(() => {
    const list = listRef.current
    if (!list) return
    setAtStart(list.scrollTop <= 4)
    setAtEnd(list.scrollTop + list.clientHeight >= list.scrollHeight - 4)
    setBarWidth(list.offsetWidth - list.clientWidth)
    if (list.scrollHeight > 0) {
      setThumb({
        top: (list.scrollTop / list.scrollHeight) * 100,
        size: Math.min(100, (list.clientHeight / list.scrollHeight) * 100),
      })
    }
  }, [])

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
      // A copy that was hidden has just been shown (the screen was turned or resized): read its scroll bar afresh.
      onScroll()
    }
    measure()
    const observer = new ResizeObserver(measure)
    cards.forEach((card) => observer.observe(card))
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [onScroll])

  useEffect(onScroll, [onScroll, height])

  return (
    <div
      id={placement === "below-map" ? "reviews-below-map" : "reviews"}
      className={hero ? "hidden scroll-mt-20 lg:block" : placement === "below-map" ? "scroll-mt-20 lg:hidden" : "scroll-mt-20"}
    >
      <h2 className={`text-balance text-center text-3xl font-bold sm:text-4xl ${lg("lg:text-left lg:text-2xl xl:text-3xl")}`}>What our customers say about us</h2>

      <div className={`relative mx-auto mt-8 max-w-5xl sm:mt-10 ${lg("lg:mt-5")}`}>
        <div
          ref={listRef}
          onScroll={onScroll}
          role="region"
          aria-label={`Customer reviews, ${count} in all: scroll down to read them`}
          tabIndex={0}
          style={height ? { height } : undefined}
          className={`reviews-window flex h-[70svh] flex-col gap-4 overflow-y-auto overscroll-y-auto rounded-3xl pb-1 pl-1 pt-1 ${barWidth === 0 ? "pr-4" : "pr-1"} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:gap-5 ${lg("lg:h-[680px] lg:gap-4 lg:rounded-2xl")}`}
        >
          {reviews.map((review, i) => (
            <figure
              key={`${review.name}-${i}`}
              className={`grid shrink-0 grid-cols-1 overflow-hidden rounded-3xl border border-primary/15 bg-primary/5 shadow-md md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${lg("lg:grid-cols-[160px_minmax(0,1fr)] lg:rounded-2xl xl:grid-cols-[200px_minmax(0,1fr)]")}`}
            >
              <div className={`relative aspect-[16/10] bg-primary/5 md:aspect-auto md:min-h-[280px] ${lg("lg:min-h-[150px]")}`}>
                <Image
                  src={review.photo.src}
                  alt={review.photo.alt}
                  fill
                  sizes={hero ? "(min-width: 1280px) 200px, (min-width: 1024px) 160px, 100vw" : "(min-width: 1024px) 360px, (min-width: 768px) 40vw, 100vw"}
                  className="object-cover"
                  style={{ objectPosition: review.photo.position ?? "center" }}
                />
              </div>
              <div className={`flex min-w-0 flex-col justify-center p-4 sm:p-7 ${lg("lg:p-3.5 xl:p-4")}`}>
                <Quote className={`h-8 w-8 text-primary ${lg("lg:h-5 lg:w-5")}`} aria-hidden="true" />
                <blockquote className={`mt-2 text-[15px] font-semibold leading-snug sm:mt-3 sm:text-lg sm:leading-relaxed ${lg("lg:mt-1.5 lg:text-sm lg:leading-snug")}`}>
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                {review.full && <FullReviewButton name={review.name} paragraphs={review.full} />}
                <figcaption className={`mt-3 ${lg("lg:mt-1.5")}`}>
                  <p className={`text-lg font-bold text-primary ${lg("lg:text-base")}`}>{review.name}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        {/* Soft edges: the card that is cut off at the bottom fades out, which says there is more to scroll to. */}
        <div
          aria-hidden="true"
          style={{ right: barWidth ?? 0 }}
          className={`pointer-events-none absolute left-0 top-0 h-8 rounded-t-3xl bg-gradient-to-b from-white to-transparent transition-opacity duration-200 ${lg("lg:rounded-t-2xl")} ${atStart ? "opacity-0" : "opacity-100"}`}
        />
        <div
          aria-hidden="true"
          style={{ right: barWidth ?? 0 }}
          className={`pointer-events-none absolute bottom-0 left-0 h-14 rounded-b-3xl bg-gradient-to-t from-white to-transparent transition-opacity duration-200 ${lg("lg:rounded-b-2xl")} ${atEnd ? "opacity-0" : "opacity-100"}`}
        />

        {/* A phone has no scroll bar that stays on show (it fades away the moment you stop), so where the window has no
            real one this stands in: a purple thumb on a light track that is always there and follows the scrolling.
            Laptops and desktops use the real scroll bar of the window, styled in app/globals.css. */}
        {barWidth === 0 && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-2 right-1 w-2 rounded-full bg-primary/15">
            <div
              className="absolute inset-x-0 rounded-full bg-primary"
              style={{ top: `${thumb.top}%`, height: `${thumb.size}%` }}
            />
          </div>
        )}
      </div>

      {/* The scroll hint and the way out to the Google profile share one line on a tablet and a laptop, so the button
          adds no height there (measured in the home page hero). On a phone the button sits under the hint. */}
      <div className={`mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 ${lg("lg:justify-between")}`}>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-primary">
          <ChevronsDown className="h-5 w-5" aria-hidden="true" />
          Scroll to read all {count} reviews
        </p>
        <a
          href={SITE.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
        >
          Read our reviews on Google <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
