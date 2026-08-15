import type { SVGProps } from "react"

function Facebook(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  )
}

function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function Youtube(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23 7.5a3 3 0 0 0-2.1-2.13C19.06 5 12 5 12 5s-7.06 0-8.9.37A3 3 0 0 0 1 7.5 31 31 0 0 0 .75 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.13C4.94 19 12 19 12 19s7.06 0 8.9-.37A3 3 0 0 0 23 16.5 31 31 0 0 0 23.25 12 31 31 0 0 0 23 7.5ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
    </svg>
  )
}

function Twitter(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23 4.9c-.8.36-1.67.6-2.58.71a4.5 4.5 0 0 0 1.98-2.48 9 9 0 0 1-2.86 1.09 4.49 4.49 0 0 0-7.65 4.1A12.74 12.74 0 0 1 2.6 3.65a4.49 4.49 0 0 0 1.39 5.99c-.73-.02-1.42-.22-2.02-.56v.06a4.49 4.49 0 0 0 3.6 4.4c-.66.18-1.36.2-2.02.08a4.5 4.5 0 0 0 4.2 3.12A9 9 0 0 1 1 18.57 12.7 12.7 0 0 0 7.9 20.6c8.3 0 12.84-6.88 12.84-12.84l-.01-.58A9.2 9.2 0 0 0 23 4.9Z" />
    </svg>
  )
}

function Linkedin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.73v20.53C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.73C24 .78 23.2 0 22.22 0Z" />
    </svg>
  )
}

const socials = [
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "YouTube", Icon: Youtube },
  { label: "Twitter", Icon: Twitter },
  { label: "LinkedIn", Icon: Linkedin },
]

export function Footer() {
  return (
    <footer className="bg-background py-8 text-center">
      <div className="flex justify-center gap-5">
        {socials.map(({ label, Icon }) => (
          <a
            key={label}
            href="#home"
            aria-label={label}
            className="text-muted-foreground transition-colors hover:text-brand"
          >
            <Icon className="size-5" />
          </a>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Powered by{" "}
        <span className="font-medium text-foreground">The Band</span> — recreated with v0
      </p>
    </footer>
  )
}
