import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Gauge, Hand, Mail, Smartphone, Sparkles } from "lucide-react";
import { BrandName } from "@/components/brand-name";
import { LogoOrbit } from "@/components/logo-orbit";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LinkedinIcon, WhatsappIcon } from "@/components/social-icons";
import { profile } from "@/lib/profile";

const title = "Abdul Wahab — Portfolio";
const description =
  "Portfolio of Syed Abdul Wahab, a student and web developer open to job opportunities, building fast, clean and modern websites that look great on every screen.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  {
    Icon: Code2,
    title: "Website development",
    text: "Clean, modern websites built from scratch and tailored to your brand.",
  },
  {
    Icon: Smartphone,
    title: "Mobile-first layouts",
    text: "Every page looks and feels just as polished on a phone as on a desktop.",
  },
  {
    Icon: Sparkles,
    title: "Smooth animation",
    text: "Subtle motion that makes a site feel alive without slowing it down.",
  },
  {
    Icon: Gauge,
    title: "Speed & quality",
    text: "Fast loading pages with tidy code that is easy to grow later.",
  },
];

const projects = [
  {
    name: "Lumen Studio",
    kind: "Agency website",
    text: "A bright, animated site for a creative studio with a simple enquiry flow.",
  },
  {
    name: "Kart",
    kind: "Online store",
    text: "A quick, easy-to-browse shop with a clean product page and cart.",
  },
  {
    name: "Pulse",
    kind: "Dashboard",
    text: "A clear dashboard that turns busy numbers into simple charts.",
  },
];

const introSkills = ["React", "TypeScript", "Tailwind CSS", "JavaScript", "Node.js"];

function Index() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="bg-page-wash pointer-events-none fixed inset-0 -z-10" />
      <SiteHeader />

      <main>
        {/* Intro */}
        <section className="relative flex min-h-svh flex-col items-center px-5 pb-20 pt-[4.5rem] sm:pt-24 lg:justify-center lg:pt-44">

          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <div className="animate-blur-in" style={{ animationDelay: "0.15s" }}>
              <LogoOrbit />
            </div>

            <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
              <h1 className="mb-9 flex items-center justify-center gap-2 font-display text-[clamp(2.25rem,12.5vw,3rem)] font-extrabold leading-none tracking-tight sm:gap-4 sm:text-7xl lg:mb-10 lg:justify-start lg:text-6xl xl:text-7xl">
                <span className="animate-rise" style={{ animationDelay: "0.1s" }}>
                  <span className="shine bg-sky-gradient shadow-sky inline-block -rotate-6 rounded-[0.3em] px-[0.4em] pb-[0.1em] pt-[0.22em] font-signature text-[0.95em] font-normal leading-[0.8] tracking-normal text-primary-foreground">
                    My
                  </span>
                </span>
                <span className="animate-blur-in relative pb-[0.14em]" style={{ animationDelay: "0.3s" }}>
                  <span className="text-ink-gradient">Portfolio</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 14"
                    preserveAspectRatio="none"
                    fill="none"
                    className="animate-draw absolute inset-x-0 bottom-0 h-[0.13em] w-full origin-left text-primary"
                    style={{ animationDelay: "1s" }}
                  >
                    <path d="M3 9C70 2 190 1 297 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p
                className="animate-rise shadow-soft inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-2 pr-4 text-sm font-semibold text-muted-foreground sm:text-base"
                style={{ animationDelay: "0.7s" }}
              >
                <span className="bg-sky-gradient grid size-7 place-items-center rounded-full text-primary-foreground">
                  <Hand aria-hidden="true" className="animate-wave size-4" />
                </span>
                Hello, I'm
              </p>
              <p
                className="animate-rise mt-4 font-display text-[clamp(1.5rem,8.4vw,2.75rem)] whitespace-nowrap font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[2.75rem] xl:text-5xl"
                style={{ animationDelay: "0.8s" }}
              >
                <span className="text-ink-gradient">{profile.signature}</span>{" "}
                <span className="text-sky-gradient">{profile.firstName}</span>{" "}
                <span className="text-ink-gradient">{profile.lastName}</span>
              </p>
              <p
                className="animate-rise mt-5 inline-flex items-center gap-3 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.16em] text-primary-deep min-[380px]:tracking-[0.22em] sm:text-sm"
                style={{ animationDelay: "0.95s" }}
              >
                <span aria-hidden="true" className="bg-sky-gradient h-px w-8 max-[359px]:hidden sm:w-12" />
                {profile.role}
                <span aria-hidden="true" className="bg-sky-gradient h-px w-8 max-[359px]:hidden sm:w-12 lg:hidden" />
              </p>
              <p
                className="animate-rise mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-lg"
                style={{ animationDelay: "1.1s" }}
              >
                I design and build fast, clean and modern websites that feel as good on a phone
                as they do on a big screen. I'm looking for a role where I can contribute to a
                team, keep learning and grow as a developer.
              </p>

              <ul
                aria-label="Tools I work with"
                className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
              >
                {introSkills.map((skill, i) => (
                  <li
                    key={skill}
                    className="animate-rise rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary-deep sm:text-sm"
                    style={{ animationDelay: `${1.2 + i * 0.07}s` }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div
                className="animate-rise mt-8 grid w-full max-w-md gap-3 min-[460px]:grid-cols-2 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
                style={{ animationDelay: "1.5s" }}
              >
                <a
                  href="#contact"
                  className="shine bg-sky-gradient shadow-sky group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full pl-7 pr-2 font-display font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep"
                >
                  Contact me
                  <span className="grid size-10 place-items-center rounded-full bg-background text-primary-deep transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </a>
                <a
                  href="#work"
                  className="btn-outline group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full pl-7 pr-2 font-display font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep"
                >
                  See my work
                  <span className="grid size-10 place-items-center rounded-full border border-border text-primary-deep transition duration-300 group-hover:border-primary">
                    <ArrowDown className="size-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </div>

              <p
                className="animate-rise mt-7 inline-flex items-center gap-2.5 text-sm font-semibold text-foreground"
                style={{ animationDelay: "1.65s" }}
              >
                <span aria-hidden="true" className="animate-ring size-2.5 rounded-full bg-primary" />
                Open to job opportunities
              </p>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About me"
            className="animate-rise group mt-14 hidden flex-col items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground transition-colors duration-300 hover:text-primary-deep lg:flex"
            style={{ animationDelay: "1.9s" }}
          >
            Scroll
            <span className="flex h-9 w-5 justify-center rounded-full border border-border pt-1.5 transition-colors duration-300 group-hover:border-primary">
              <span className="animate-scroll-dot bg-sky-gradient h-1.5 w-1 rounded-full" />
            </span>
          </a>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <p className="flex items-center gap-4 sm:gap-5">
                <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
                <span className="font-signature text-6xl leading-none text-primary sm:text-7xl">
                  About me
                </span>
                <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
              </p>
              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
                <span className="text-ink-gradient">Curious by nature,</span>{" "}
                <span className="relative inline-block pb-[0.12em] text-primary">
                  developer
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 14"
                    preserveAspectRatio="none"
                    fill="none"
                    className="absolute inset-x-0 bottom-0 h-[0.13em] w-full text-primary"
                  >
                    <path d="M3 9C70 2 190 1 297 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                <span className="text-ink-gradient">by choice.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
                I'm{" "}
                <span className="font-semibold text-foreground">
                  {profile.signature} {profile.firstName} {profile.lastName}
                </span>
                , a student and web developer who enjoys turning ideas into websites people love
                to use. Here is what drives me, how I got here and where I'm heading.
              </p>
              <Link
                to="/about"
                viewTransition
                className="group mt-10 inline-flex items-center gap-4 rounded-full font-display text-lg font-semibold tracking-wide text-foreground transition-colors duration-300 hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-deep sm:text-xl"
              >
                <span className="relative pb-1.5">
                  View about me
                  <span
                    aria-hidden="true"
                    className="bg-sky-gradient absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-[0.35] rounded-full transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 text-primary transition-transform duration-500 ease-out group-hover:translate-x-2"
                />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">
                What I do
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Everything a great website needs.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ Icon, title: name, text }, i) => (
                <Reveal key={name} delay={i * 100} className="h-full">
                  <article className="group shadow-soft h-full rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-2 hover:shadow-sky">
                    <span className="bg-sky-gradient grid size-12 place-items-center rounded-2xl text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-6 font-display text-lg font-bold">{name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">
                Selected work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                A few recent projects.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.name} delay={i * 120} className="h-full">
                  <article className="group shadow-soft h-full overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-2 hover:shadow-sky">
                    <div
                      aria-hidden="true"
                      className="relative h-48 overflow-hidden border-b border-border bg-muted"
                    >
                      <div className="absolute -right-8 -top-8 size-36 rounded-full bg-primary-glow/50 transition-transform duration-700 group-hover:scale-150" />
                      <div className="absolute inset-x-6 bottom-0 h-32 translate-y-4 shadow-soft rounded-t-2xl border border-border bg-background p-4 transition-transform duration-500 group-hover:translate-y-0">
                        <div className="h-2.5 w-1/3 rounded-full bg-primary-glow" />
                        <div className="mt-3 h-2 w-4/5 rounded-full bg-secondary" />
                        <div className="mt-2 h-2 w-3/5 rounded-full bg-secondary" />
                        <div className="mt-4 flex gap-2">
                          <div className="h-8 flex-1 rounded-lg bg-secondary" />
                          <div className="h-8 flex-1 rounded-lg bg-primary-glow/70" />
                        </div>
                      </div>
                    </div>
                    <div className="p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-deep">
                        {project.kind}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold">{project.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{project.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 px-5 pb-20 sm:pb-28">
          <Reveal className="mx-auto max-w-6xl">
            <div className="shadow-soft relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="relative">
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  Let's build something together.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
                  Have a project in mind? Send me a message and I'll get back to you soon.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shine bg-sky-gradient shadow-sky inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1"
                  >
                    <WhatsappIcon className="size-5" /> WhatsApp
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
                  >
                    <LinkedinIcon className="size-5" /> LinkedIn
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
                  >
                    <Mail className="size-5" /> Email
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

<SiteFooter className="-mt-20 sm:-mt-28" />
    </div>
  );
}
