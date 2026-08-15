"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <>
      <section id="contact" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-3xl font-normal tracking-wide">CONTACT</h2>
        <p className="mt-6 text-center text-muted-foreground">Fans? Drop a note!</p>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MapPin className="size-5 text-brand" /> Chicago, US
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-5 text-brand" /> Phone no: + 0151515
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 text-brand" /> Email : mail@mail.com
            </li>
          </ul>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Name"
                aria-label="Name"
                className="border border-input bg-background px-3 py-2 text-sm outline-none focus:border-brand"
              />
              <input
                required
                type="email"
                placeholder="Contact"
                aria-label="Contact email"
                className="border border-input bg-background px-3 py-2 text-sm outline-none focus:border-brand"
              />
            </div>
            <input
              required
              type="text"
              placeholder="Message"
              aria-label="Message"
              className="w-full border border-input bg-background px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <button
              type="submit"
              className="bg-brand px-5 py-2 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
            >
              Send
            </button>
            {sent && <p className="text-sm text-brand">Thanks! Your message has been sent.</p>}
          </form>
        </div>
      </section>

      <div className="relative aspect-[16/6] w-full">
        <Image src="/images/map.png" alt="Map of the venue location" fill className="object-cover" />
      </div>
    </>
  )
}
