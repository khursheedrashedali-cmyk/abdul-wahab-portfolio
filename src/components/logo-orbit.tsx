import { useEffect, useRef } from "react";
import logo from "@/assets/wahab-logo.png.asset.json";
import { profile } from "@/lib/profile";
import { GithubIcon, GmailIcon, LinkedinIcon, WhatsappIcon } from "@/components/social-icons";

/** One tilted orbit per badge. Lengths are in % of the stage width (cqw). */
type Orbit = { radius: number; tilt: number; turn: number; phase: number; period: number };

const badges: { label: string; href?: string; shape: string; orbit: Orbit; Icon: () => React.JSX.Element }[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    shape: "rounded-full",
    orbit: { radius: 35, tilt: 62, turn: -28, phase: 205, period: 26 },
    Icon: () => <GmailIcon className="size-full" />,
  },
  {
    label: "WhatsApp",
    href: profile.whatsapp,
    shape: "rounded-[38%]",
    orbit: { radius: 37, tilt: 58, turn: 34, phase: 330, period: 30 },
    Icon: () => <WhatsappIcon className="size-full text-[var(--brand-whatsapp)]" />,
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    shape: "rounded-[30%]",
    orbit: { radius: 34, tilt: 66, turn: 82, phase: 95, period: 28 },
    Icon: () => <LinkedinIcon className="size-full text-[var(--brand-linkedin)]" />,
  },
  {
    // Shown only; not a link until the owner sends his GitHub address.
    label: "GitHub",
    shape: "rounded-[26%]",
    orbit: { radius: 36, tilt: 60, turn: -75, phase: 20, period: 32 },
    Icon: () => <GithubIcon className="size-full text-foreground" />,
  },
];

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Where a badge sits `seconds` into its orbit: same size all the way round, in front of the logo or hidden behind it. */
function place({ radius, tilt, turn, phase, period }: Orbit, seconds: number) {
  const angle = rad(phase) + (seconds / period) * Math.PI * 2;
  const along = radius * Math.cos(angle);
  const across = radius * Math.sin(angle) * Math.cos(rad(tilt));
  const depth = Math.sin(angle) * Math.sin(rad(tilt));
  const x = along * Math.cos(rad(turn)) - across * Math.sin(rad(turn));
  const y = along * Math.sin(rad(turn)) + across * Math.cos(rad(turn));
  return {
    transform: `translate(-50%, -50%) translate(${x.toFixed(2)}cqw, ${y.toFixed(2)}cqw)`,
    zIndex: depth >= 0 ? 30 : 10,
  };
}

/** The logo stands still while the contact badges circle it on tilted orbits, passing in front and behind. */
export function LogoOrbit() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    let seconds = 0;
    const tick = (now: number) => {
      if (!paused.current) seconds += Math.min(now - last, 100) / 1000;
      last = now;
      badges.forEach((badge, i) => {
        const el = refs.current[i];
        if (!el) return;
        const { transform, zIndex } = place(badge.orbit, seconds);
        el.style.transform = transform;
        el.style.zIndex = String(zIndex);
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const hold = (value: boolean) => () => {
    paused.current = value;
  };

  return (
    <div
      className="@container relative mx-auto aspect-square w-72 sm:w-96 lg:w-[30rem]"
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
    >
      <div aria-hidden="true" className="animate-orbit-glow absolute inset-[18%]">
        <div className="absolute left-0 top-[8%] size-[58%] rounded-full bg-primary-glow/60 blur-2xl sm:blur-3xl" />
        <div className="absolute bottom-[8%] right-0 size-[58%] rounded-full bg-[var(--brand-warm-glow)] blur-2xl sm:blur-3xl" />
      </div>
      <div className="orbit-disc absolute left-1/2 top-1/2 z-20 grid size-[36%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card">
        <img
          src={logo.url}
          alt="Syed Abdul Wahab logo"
          width={640}
          height={640}
          fetchPriority="high"
          className="size-[66%] rounded-full object-cover"
        />
      </div>
      {badges.map(({ label, href, shape, orbit, Icon }, i) => {
        const shared = {
          ref: (el: HTMLElement | null) => {
            refs.current[i] = el;
          },
          className: `contact-badge-shadow absolute left-1/2 top-1/2 grid size-[19%] place-items-center bg-card p-[4.5%] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${shape}`,
          style: place(orbit, 0),
        };
        return href ? (
          <a
            key={label}
            {...shared}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon />
          </a>
        ) : (
          <span key={label} {...shared} role="img" aria-label={label}>
            <Icon />
          </span>
        );
      })}
    </div>
  );
}
