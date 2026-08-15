import Image from "next/image"

const soldOut = [
  { month: "September", status: "Sold Out" },
  { month: "October", status: "Sold Out" },
  { month: "November", status: null },
]

const events = [
  {
    img: "/images/concert-1.png",
    date: "7 Feb 2026",
    text: "Some example text some example text. John Doe is an architect and engineer",
  },
  {
    img: "/images/concert-2.png",
    date: "8 Feb 2026",
    text: "Some example text some example text. John Doe is an architect and engineer",
  },
  {
    img: "/images/concert-3.png",
    date: "9 Feb 2026",
    text: "Some example text some example text. John Doe is an architect and engineer",
  },
]

export function TourSection() {
  return (
    <section id="tour" className="bg-foreground text-background">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-3xl font-normal tracking-wide">TOUR DATES</h2>
        <p className="mt-6 text-center text-background/70">Remember to book your tickets!</p>

        <ul className="mt-8 divide-y divide-background/10 border border-background/15">
          {soldOut.map((item) => (
            <li key={item.month} className="flex items-center gap-3 px-4 py-3 text-sm">
              <span>{item.month} :</span>
              {item.status && (
                <span className="bg-destructive px-2 py-0.5 text-xs font-medium text-background">
                  {item.status}
                </span>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {events.map((event) => (
            <article key={event.date} className="bg-background text-foreground">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={event.img || "/placeholder.svg"}
                  alt={`Concert on ${event.date}`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg">{event.date}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{event.text}</p>
                <button className="mt-4 bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90">
                  Buy Tickets
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
