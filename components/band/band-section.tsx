import Image from "next/image"

const members = [
  { name: "John", role: "Guitar", img: "/images/member-1.png" },
  { name: "Priya", role: "Vocals", img: "/images/member-2.png" },
  { name: "Mark", role: "Drums", img: "/images/member-3.png" },
]

export function BandSection() {
  return (
    <section id="band" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-center text-3xl font-normal tracking-wide">THE BAND</h2>
      <p className="mt-6 text-center text-muted-foreground">We love Music!</p>

      <div className="mt-8 space-y-4 text-sm leading-relaxed text-foreground/80">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores tempore libero maxime magnam
          hic optio provident qui ratione odio atque laboriosam et ea ut aliquam, in vero accusamus
          eveniet ipsam?
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Assumenda aliquam impedit ipsum at
          pariatur dolorum laborum accusantium! Eligendi esse reiciendis eaque! Accusamus nobis neque
          veritatis quo? Eum sit ut officiis?
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {members.map((member) => (
          <figure key={member.name} className="overflow-hidden border border-border bg-card">
            <div className="relative aspect-square w-full bg-muted">
              <Image
                src={member.img || "/placeholder.svg"}
                alt={`${member.name}, ${member.role}`}
                fill
                className="object-cover"
              />
            </div>
            <figcaption className="p-4 text-center">
              <p className="text-lg">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
