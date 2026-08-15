"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    src: "/images/slide-la.png",
    title: "Los Angeles",
    caption: "We had the best time playing at Venice Beach!",
  },
  {
    src: "/images/slide-ny.png",
    title: "New York",
    caption: "The atmosphere in New York is lorem ipsum.",
  },
  {
    src: "/images/slide-chi.png",
    title: "Chicago",
    caption: "The night the lights went out in Chicago!",
  },
]

export function Slideshow() {
  const [index, setIndex] = useState(0)

  const go = useCallback((dir: number) => {
    setIndex((prev) => (prev + dir + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const id = setInterval(() => go(1), 5000)
    return () => clearInterval(id)
  }, [go])

  return (
    <section id="home" className="relative h-[70vh] min-h-[420px] w-full bg-foreground">
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.src || "/placeholder.svg"}
            alt={slide.title}
            fill
            priority={i === 0}
            className="object-contain"
          />
          <div className="absolute inset-x-0 bottom-16 text-center text-background drop-shadow-lg">
            <h2 className="text-2xl font-medium md:text-3xl">{slide.title}</h2>
            <p className="mt-1 text-sm md:text-base">{slide.caption}</p>
          </div>
        </div>
      ))}

      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-background/70 transition-colors hover:bg-background/10 hover:text-background"
        aria-label="Previous slide"
      >
        <ChevronLeft className="size-8" />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-background/70 transition-colors hover:bg-background/10 hover:text-background"
        aria-label="Next slide"
      >
        <ChevronRight className="size-8" />
      </button>

      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => setIndex(i)}
            className={`h-3 w-3 rounded-full transition-colors ${
              i === index ? "bg-background" : "bg-background/40 hover:bg-background/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  )
}
