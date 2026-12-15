import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconTile, MapTile, type CountryName, type IconName } from "@/components/careers/icon-tile";
import { Reveal } from "@/components/careers/reveal";
import { HoverFill } from "@/components/marketing/hover-fill";
import { CookieSettingsButton } from "@/components/privacy/cookie-settings-button";

export const metadata: Metadata = {
  title: "Careers — Ovaal",
  description: "Join a young, ambitious, remote-first global team building the platform restaurants run on.",
};

const values = ["Move fast", "Own it", "Work from anywhere", "Say it straight", "Obsess over restaurants", "Raise the bar"];

const principles: { icon: IconName; title: string; body: string }[] = [
  { icon: "bolt", title: "Move fast, then make it better.", body: "We’d rather ship, learn and improve than wait for perfect. Speed is a habit, and we practise it every day." },
  { icon: "flag", title: "Own it, end to end.", body: "You own your work from the first idea to the result, with the trust to make the calls along the way." },
  { icon: "compass", title: "Freedom, with accountability.", body: "Work from anywhere, on a schedule that suits you. What counts is what you deliver, not when you’re online." },
  { icon: "cloche", title: "Obsess over restaurants.", body: "Every decision starts with the people running a busy service. We listen closely and build for how they really work." },
  { icon: "speech", title: "Say it straight.", body: "We’re direct, kind and honest with each other. The best idea wins, wherever it comes from." },
  { icon: "climb", title: "Raise the bar together.", body: "We push each other to grow, celebrate the wins and learn from the misses quickly." },
];

const locations: { country: string; map: CountryName; zone: string }[] = [
  { country: "Ghana", map: "ghana", zone: "GMT" },
  { country: "Nigeria", map: "nigeria", zone: "WAT" },
  { country: "United States", map: "united-states", zone: "US time zones" },
];

const rituals: { icon: IconName; title: string; body: string; photo: string; alt: string; position?: string }[] = [
  { icon: "plane", title: "Team offsites", body: "A few times a year we get together in person, wherever the team is, to plan what’s next, build together and celebrate what we’ve done." , photo: "/careers/offsite-waterfall.webp", alt: "A group of friends on a trip to a waterfall", position: "center 70%" },
  { icon: "screen", title: "Demo days", body: "We regularly show each other what we’ve shipped. Big feature or small fix, good work gets seen." , photo: "/careers/demo-presenting.webp", alt: "A woman presenting an idea to a room", position: "center 30%" },
  { icon: "confetti", title: "Loud about wins", body: "A new restaurant goes live, a record weekend, a stubborn bug finally fixed. We make noise about it." , photo: "/careers/wins-high-five.webp", alt: "Two colleagues high-fiving in an office" },
  { icon: "utensils", title: "Time with restaurants", body: "Everyone spends time with the restaurants we serve, from watching a busy service to a call with an owner." , photo: "/audiences/local-eateries.webp", alt: "A local eatery with food ready at the serving counter" },
  { icon: "code", title: "Hack weeks", body: "We set time aside to build the ideas that don’t fit on the roadmap yet. Some of the best ones end up on it." , photo: "/careers/hack-coding.webp", alt: "Two people coding together at a monitor" },
  { icon: "book", title: "Learning out loud", body: "We share what we’re learning, from short talks to write-ups, so the whole team gets better together." , photo: "/careers/learning-whiteboard.webp", alt: "A man presenting at a whiteboard to colleagues", position: "center 35%" },
];

const perks: { icon: IconName; title: string; body: string }[] = [
  { icon: "globe", title: "Work from anywhere", body: "Home, a café or a co-working space. Pick the place where you do your best work." },
  { icon: "clock", title: "Own your time", body: "Flexible hours, built around outcomes rather than time spent online." },
  { icon: "key", title: "Real responsibility, early", body: "A small team with a big scope. Your work ships and makes a difference from your first weeks." },
  { icon: "bulb", title: "Learn fast", body: "Work alongside product, design, engineering, sales and operations, and grow faster for it." },
  { icon: "heart", title: "Work that matters", body: "What you build runs real restaurants: their orders, their kitchens and their guests’ experience." },
  { icon: "people", title: "A team that pushes you", body: "Ambitious people who care about the craft, the customer and each other." },
];

// Stock photography under the Unsplash License, used as mood imagery rather than pictures of the
// Ovaal team. Sources (unsplash.com/photos/…): team-collaborating kwzWjTnDPLk (@disruptxn),
// colleagues-smiling P6-3klZ9Ypw (@cutinamoment), sofa-discussion M7ALc3UuX_g (@iwaria),
// terrace-remote KfnUVCCTDDI (@ethnoza), garden-call ql0Bzke7too (@officialnanakay),
// celebrating-outdoors 3DG8UO3T1tk (@yanick_folly_229), headphones-smiling nBiJoRbVHmA (@mhyk3y),
// offsite-waterfall QkftoMBGJNU (@twendeafricatours), demo-presenting QzS4u1uTwuY (@ideanaire),
// wins-high-five ti8cT-DKwes (@ninthgrid_), hack-coding IgUR1iX0mqM (@disruptxn),
// learning-whiteboard CjYnf6YL0NY (@ukblacktech).
function Photo({ src, alt, sizes, position = "center", priority = false }: { src: string; alt: string; sizes: string; position?: string; priority?: boolean }) {
  return (
    <div className="relative h-full min-h-0 overflow-hidden rounded-[1.5rem] bg-primary-foreground/10 sm:rounded-[1.75rem]">
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}

const rolesUrl = "https://app.getrolio.com/ovaal";

const pill = "group relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-semibold transition-[color,scale] duration-150 active:scale-[.96] focus-visible:outline-2 focus-visible:outline-offset-4";

export default function CareersPage() {
  return (
    <div className="min-h-svh bg-background text-primary-foreground">
      <a href="#careers-content" className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-sm focus:not-sr-only focus:fixed focus:top-4 focus:left-4">Skip to content</a>

      <header className="bg-primary-foreground px-6 text-white sm:px-12 lg:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 py-6">
          <Link href="/" aria-label="Ovaal home" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><Image src="/pwa-192x192.png" alt="" width={30} height={30} className="rounded-lg" /><span className="text-2xl font-semibold tracking-[-.065em]">Ovaal</span></Link>
          <a href={rolesUrl} target="_blank" rel="noopener noreferrer" className={`${pill} min-h-11 px-5 py-2.5 text-xs text-primary-foreground hover:text-primary focus-visible:outline-primary`}><HoverFill color="dark" /><span className="relative z-10">Open roles</span><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </header>

      <main id="careers-content">
        <section aria-labelledby="careers-title" className="relative isolate overflow-hidden bg-primary-foreground px-6 pt-10 pb-16 text-white sm:px-12 sm:pt-16 sm:pb-24 lg:px-16">
          <div aria-hidden="true" className="absolute -right-40 -bottom-56 -z-10 size-[34rem] rounded-full bg-primary/15 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[.14em] text-primary uppercase">Careers at Ovaal</p>
              <h1 id="careers-title" className="mt-6 max-w-[13ch] text-[clamp(2.9rem,7vw,6.25rem)] leading-[.98] font-medium tracking-[-.06em]">Build what restaurants run on.</h1>
              <p className="mt-7 max-w-xl font-subtext text-base leading-relaxed text-white/75 sm:text-lg">We’re a young, remote-first global team, with teammates today in Ghana, Nigeria and the United States. We move fast, take ownership and give each other the freedom to do our best work, wherever we are.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={rolesUrl} target="_blank" rel="noopener noreferrer" className={`${pill} text-primary-foreground hover:text-primary focus-visible:outline-primary`}><HoverFill color="dark" /><span className="relative z-10">See open roles</span><span className="sr-only"> (opens in a new tab)</span></a>
                <a href="#how-we-work" className={`${pill} border border-white/25 text-white hover:text-primary-foreground focus-visible:outline-primary`}><HoverFill color="lime" base="glass" /><span className="relative z-10">How we work</span></a>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                {[["Global", "team, hiring anywhere"], ["Remote", "first, by design"], ["Day one", "ownership of real work"]].map(([value, label]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-white/[.04] p-4 sm:p-6">
                    <dt className="sr-only">{label}</dt>
                    <dd><span className="block text-[clamp(1.35rem,3.4vw,2.6rem)] leading-none font-medium tracking-[-.05em] text-primary">{value}</span><span className="mt-2 block font-subtext text-xs leading-snug text-white/65 sm:text-sm">{label}</span></dd>
                  </div>
                ))}
            </dl>
          </div>
          <div className="mx-auto mt-14 grid h-[260px] max-w-7xl grid-cols-[1.7fr_1fr] gap-3 sm:mt-20 sm:h-[420px] lg:h-[540px]">
            <Photo src="/careers/team-collaborating.webp" alt="A group of young colleagues working together at their laptops" sizes="(min-width: 1280px) 800px, 62vw" priority />
            <Photo src="/careers/colleagues-smiling.webp" alt="Two colleagues smiling while working at a laptop" sizes="(min-width: 1280px) 470px, 37vw" position="center 30%" priority />
          </div>
        </section>

        <div aria-hidden="true" className="overflow-hidden bg-primary py-4 text-primary-foreground">
          <div className="flex w-max animate-[marquee_32s_linear_infinite] motion-reduce:animate-none">
            {[0, 1].map(copy => (
              <ul key={copy} className="flex shrink-0">
                {values.map(value => <li key={value} className="flex items-center gap-6 pr-6 text-lg font-medium tracking-[-.03em] whitespace-nowrap sm:text-xl">{value}<span className="size-2 rounded-full bg-primary-foreground" /></li>)}
              </ul>
            ))}
          </div>
        </div>

        <section aria-labelledby="who-we-are" className="px-6 py-20 sm:px-12 sm:py-28 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20">
            <p id="who-we-are" className="text-xs font-medium tracking-[.14em] text-primary-foreground/55 uppercase">Who we are</p>
            <Reveal>
              <p className="max-w-4xl text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.1] font-medium tracking-[-.045em]">We’re young, ambitious and building something restaurants rely on <span className="bg-primary px-1.5 [box-decoration-break:clone]">every single day.</span></p>
              <div className="mt-10 grid max-w-4xl gap-6 font-subtext text-base leading-[1.8] text-primary-foreground/75 md:grid-cols-2">
                <p>Restaurants don’t get days off, and the software they run on can’t either. So we hold a high bar. We set ambitious goals, ship quickly, learn from real restaurants and go again.</p>
                <p>We also believe great work doesn’t need a fixed desk or a nine-to-five. You choose where and when you work. In return, we expect ownership, pace and results. Freedom and intensity aren’t opposites here. Together, they’re how we work.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="how-we-work" aria-labelledby="how-we-work-title" className="scroll-mt-6 px-6 pb-20 sm:px-12 sm:pb-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <Reveal className="flex flex-col justify-between gap-5 border-t border-primary-foreground/15 pt-10 md:flex-row md:items-end">
              <h2 id="how-we-work-title" className="text-[clamp(2.2rem,4.5vw,4rem)] leading-none font-medium tracking-[-.055em]">How we work</h2>
              <p className="max-w-sm font-subtext text-sm leading-relaxed text-primary-foreground/65">Six principles that shape how we build, decide and treat each other.</p>
            </Reveal>
            <Reveal className="mt-12 h-[240px] sm:h-[360px] lg:h-[440px]">
              <Photo src="/careers/sofa-discussion.webp" alt="Three colleagues talking through an idea on a sofa" sizes="(min-width: 1280px) 1280px, 100vw" position="center 45%" />
            </Reveal>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((principle, index) => (
                <li key={principle.title}>
                  <Reveal delay={(index % 3) * .08} className="flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-primary-foreground/8 transition-colors duration-200 hover:bg-primary/25">
                    <div className="flex items-start justify-between gap-4">
                      <IconTile name={principle.icon} />
                      <span className="text-sm font-medium text-primary-foreground/40">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-8 text-2xl leading-tight font-medium tracking-[-.04em]">{principle.title}</h3>
                    <p className="mt-3 font-subtext text-[15px] leading-relaxed text-primary-foreground/70">{principle.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="remote-title" className="px-6 sm:px-12 lg:px-16">
          <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary-foreground px-6 py-14 text-white sm:px-12 sm:py-20">
            <div aria-hidden="true" className="absolute -top-40 -left-32 -z-10 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Reveal>
                <p className="text-xs font-medium tracking-[.14em] text-primary uppercase">Remote first</p>
                <h2 id="remote-title" className="mt-5 text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-.055em]">One team.<br />Anywhere.</h2>
                <p className="mt-6 max-w-lg font-subtext text-base leading-relaxed text-white/75">We’re a global team that hires great people wherever they are. We write things down, keep meetings few and focused, and make the most of the hours we share. You’ll have the freedom to work your way, and a team that’s always a message away.</p>
              </Reveal>
              <div>
              <p className="mb-4 font-subtext text-xs tracking-[.08em] text-white/55 uppercase">Where our team is today</p>
              <ul className="grid gap-3">
                {locations.map((location, index) => (
                  <li key={location.country}>
                    <Reveal delay={index * .08} className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[.04] py-3 pr-6 pl-3">
                      <span className="flex min-w-0 items-center gap-4"><MapTile country={location.map} /><span className="text-[clamp(1.35rem,2.4vw,2.1rem)] leading-tight font-medium tracking-[-.05em]">{location.country}</span></span>
                      <span className="shrink-0 font-subtext text-xs tracking-[.08em] whitespace-nowrap text-primary uppercase">{location.zone}</span>
                    </Reveal>
                  </li>
                ))}
                <li>
                  <Reveal delay={locations.length * .08} className="flex items-center justify-between gap-4 rounded-3xl border border-dashed border-primary/45 py-3 pr-6 pl-3">
                    <span className="flex min-w-0 items-center gap-4"><IconTile name="globe" size="lg" /><span className="text-[clamp(1.35rem,2.4vw,2.1rem)] leading-tight font-medium tracking-[-.05em] text-primary">Wherever you are</span></span>
                    <span className="shrink-0 font-subtext text-xs tracking-[.08em] whitespace-nowrap text-white/60 uppercase">Next</span>
                  </Reveal>
                </li>
              </ul>
              </div>
            </div>
            <div className="mt-10 grid h-[220px] grid-cols-2 gap-3 sm:h-[340px]">
              <Photo src="/careers/terrace-remote.webp" alt="Someone working on a laptop from a leafy terrace" sizes="(min-width: 1280px) 600px, 46vw" />
              <Photo src="/careers/garden-call.webp" alt="Someone on a call in a garden with a laptop open beside them" sizes="(min-width: 1280px) 600px, 46vw" position="40% center" />
            </div>
          </div>
        </section>

        <section aria-labelledby="life-title" className="mt-20 bg-white px-6 py-20 sm:mt-28 sm:px-12 sm:py-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-[.14em] text-primary-foreground/55 uppercase">Life at Ovaal</p>
                <h2 id="life-title" className="mt-5 max-w-[16ch] text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-.055em]">Remote first. Never alone.</h2>
              </div>
              <p className="max-w-sm font-subtext text-sm leading-relaxed text-primary-foreground/65">We work from wherever suits us, but we make time to come together, share what we’re building and celebrate it.</p>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rituals.map((ritual, index) => (
                <li key={ritual.title}>
                  <Reveal delay={(index % 3) * .08} className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-background">
                    <div className="relative aspect-[4/3]">
                      <Image src={ritual.photo} alt={ritual.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" className="object-cover" style={{ objectPosition: ritual.position ?? "center" }} />
                    </div>
                    <div className="relative px-6 pb-7 sm:px-7">
                      <div className="-mt-7 mb-5 w-fit rounded-[1.15rem] ring-4 ring-background"><IconTile name={ritual.icon} /></div>
                      <h3 className="text-xl font-medium tracking-[-.035em]">{ritual.title}</h3>
                      <p className="mt-2 font-subtext text-[15px] leading-relaxed text-primary-foreground/70">{ritual.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="perks-title" className="px-6 py-20 sm:px-12 sm:py-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
              <Reveal className="max-w-2xl">
                <h2 id="perks-title" className="text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-.055em]">Why you’ll love it here</h2>
                <p className="mt-5 font-subtext text-base leading-relaxed text-primary-foreground/70">We’re building a place where ambitious people do the best work of their careers, and still have a life outside it.</p>
              </Reveal>
              <Reveal delay={.1} className="grid h-[240px] grid-cols-2 gap-3 sm:h-[340px]">
                <Photo src="/careers/celebrating-outdoors.webp" alt="Friends celebrating together outdoors" sizes="(min-width: 1024px) 330px, 46vw" />
                <Photo src="/careers/headphones-smiling.webp" alt="A woman in headphones smiling at her phone" sizes="(min-width: 1024px) 330px, 46vw" position="30% center" />
              </Reveal>
            </div>
            <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {perks.map((perk, index) => (
                <li key={perk.title}>
                  <Reveal delay={(index % 3) * .08}>
                    <IconTile name={perk.icon} />
                    <h3 className="mt-5 text-xl font-medium tracking-[-.035em]">{perk.title}</h3>
                    <p className="mt-2.5 font-subtext text-[15px] leading-relaxed text-primary-foreground/70">{perk.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="open-roles" aria-labelledby="open-roles-title" className="scroll-mt-6 px-6 sm:px-12 lg:px-16">
          <Reveal className="relative isolate mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 overflow-hidden rounded-[2rem] bg-primary-foreground px-7 py-14 text-white sm:px-12 sm:py-20 md:flex-row md:items-end">
            <div aria-hidden="true" className="absolute -right-32 -bottom-48 -z-10 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[.14em] text-primary uppercase">Open roles</p>
              <h2 id="open-roles-title" className="mt-5 text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-.055em]">Find your role at Ovaal.</h2>
              <p className="mt-5 max-w-lg font-subtext text-base leading-relaxed text-white/75">See every open role, where it’s based and what it involves. Applying takes a few minutes.</p>
            </div>
            <a href={rolesUrl} target="_blank" rel="noopener noreferrer" className={`${pill} shrink-0 gap-2 text-primary-foreground hover:text-primary focus-visible:outline-primary`}>
              <HoverFill color="dark" />
              <span className="relative z-10">View open roles</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 size-4"><path d="M7 17 17 7M8 7h9v9" /></svg>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </section>

        <section aria-labelledby="closing-title" className="px-6 py-20 sm:px-12 sm:py-24 lg:px-16">
          <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-primary px-7 py-12 sm:px-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 id="closing-title" className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] font-medium tracking-[-.05em]">Don’t see the right role?</h2>
              <p className="mt-4 font-subtext text-base leading-relaxed text-primary-foreground/75">We’re always keen to meet ambitious people. Tell us what you’d bring to Ovaal.</p>
            </div>
            <a href="mailto:hello@ovaal.xyz?subject=Working%20at%20Ovaal" className={`${pill} shrink-0 bg-primary-foreground text-white transition-colors hover:bg-secondary focus-visible:outline-primary-foreground`}>Get in touch</a>
          </Reveal>
        </section>
      </main>

      <footer className="px-6 pb-9 sm:px-12 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-t border-primary-foreground/10 pt-8 sm:flex-row sm:items-end">
          <p className="font-subtext text-xs leading-relaxed text-primary-foreground/70">© 2026 Forge Studios.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/" className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">Home</Link>
            <Link href="/privacy-policy" className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">Privacy Policy</Link>
            <Link href="/terms-of-service" className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">Terms of Service</Link>
            <CookieSettingsButton />
          </nav>
        </div>
      </footer>
    </div>
  );
}
