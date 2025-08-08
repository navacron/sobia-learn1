import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const NAME = "Your Name"
const TAGLINE = "CS Graduate, Rutgers"
const ABOUT =
  "I’m a Computer Science graduate from Rutgers with interests in full‑stack development, systems, and human‑centered design. I enjoy building clean, fast web experiences and solving real-world problems with code."

export default function Page() {
  return (
    <div className="min-h-[100dvh] bg-[#f5f5f5]">
      <header className="w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold tracking-tight text-neutral-900">{NAME}</span>
              <span className="text-sm text-neutral-500">{TAGLINE}</span>
            </div>
          </div>
          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-neutral-700 md:flex">
            <Link href="#resume" className="hover:underline underline-offset-4">Resume</Link>
            <span className="h-5 w-px bg-neutral-300" aria-hidden="true" />
            <Link href="#projects" className="hover:underline underline-offset-4">Projects</Link>
            <span className="h-5 w-px bg-neutral-300" aria-hidden="true" />
            <Link href="#contact" className="hover:underline underline-offset-4">Contact</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-8 md:grid-cols-2 md:gap-12 lg:pb-24 lg:pt-16">
          {/* Portrait */}
          <div className="flex items-center justify-center">
            <div className="relative aspect-square w-[78vw] max-w-[560px] overflow-hidden rounded-full shadow-sm ring-1 ring-black/5">
              <Image
                src="/bw-portrait.png"
                alt={`Portrait of ${NAME}`}
                width={700}
                height={700}
                priority
                sizes="(max-width: 768px) 78vw, (max-width: 1024px) 45vw, 560px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Text + CTAs */}
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl font-extrabold tracking-tight text-neutral-900 md:text-6xl">Hello</h1>
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-neutral-900">A Bit About Me</h2>
              <p className="max-w-prose text-neutral-600">{ABOUT}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-6">
              <CircleCta href="#resume" label="Resume" className="bg-amber-400" />
              <CircleCta href="#projects" label="Projects" className="bg-red-500" />
              <CircleCta href="#contact" label="Contact" className="bg-teal-300" />
            </div>
          </div>
        </section>

        {/* Anchor placeholders for navigation targets */}
        <section id="resume" className="mx-auto max-w-5xl px-6 py-12">
          <h3 className="text-2xl font-semibold">Resume</h3>
          <p className="mt-2 text-neutral-600">
            Add a link to your PDF resume or embed details here.
          </p>
        </section>

        <section id="projects" className="mx-auto max-w-5xl px-6 py-12">
          <h3 className="text-2xl font-semibold">Projects</h3>
          <p className="mt-2 text-neutral-600">
            Showcase selected work, screenshots, and links to code or live demos.
          </p>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-12">
          <h3 className="text-2xl font-semibold">Contact</h3>
          <p className="mt-2 text-neutral-600">
            Add your email, a contact form, or social links.
          </p>
        </section>
      </main>
    </div>
  )
}

function CircleCta({
  href,
  label,
  className = "",
}: {
  href: string
  label: string
  className?: string
}) {
  return (
    <Link href={href} className="group block focus:outline-none">
      <Button
        asChild
        className={[
          "h-28 w-28 rounded-full px-0 text-base font-semibold text-neutral-900 shadow-sm transition",
          "border border-black/5 hover:scale-105 hover:shadow",
          "md:h-36 md:w-36",
          className,
        ].join(" ")}
      >
        <span aria-label={label}>{label}</span>
      </Button>
    </Link>
  )
}
