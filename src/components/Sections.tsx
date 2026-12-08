import { blessingsOf, type SideConfig } from "@/lib/wedding";
import Countdown from "./Countdown";
import { Flourish, Sprig } from "./Florals";
import Reveal from "./Reveal";

export function Heading({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="script mt-3 text-5xl text-rose-deep sm:text-6xl">
        {title}
      </h2>
      <Flourish className="mx-auto mt-4 w-48" />
    </Reveal>
  );
}

export function Hero({ cfg }: { cfg: SideConfig }) {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      <Sprig className="sway pointer-events-none absolute -left-10 top-0 w-56 opacity-90 sm:w-80" />
      <Sprig className="sway pointer-events-none absolute -right-10 bottom-0 w-56 rotate-180 opacity-90 sm:w-80" />

      <Reveal>
        <p className="mx-auto max-w-md text-lg italic text-ink-soft">“{cfg.verse.text}”</p>
        <p className="eyebrow mt-2">{cfg.verse.ref}</p>
      </Reveal>

      <Reveal delay={0.15} className="mt-14">
        <p className="eyebrow">Together with their families</p>
        <h1 className="mt-6 leading-[0.9]">
          <span className="script block text-[clamp(2.1rem,9.6vw,7rem)] whitespace-nowrap text-rose-deep">{cfg.heroNames[0]}</span>
          <span className="my-3 block text-2xl italic text-sage-deep sm:text-3xl">&amp;</span>
          <span className="script block text-[clamp(2.1rem,9.6vw,7rem)] whitespace-nowrap text-rose-deep">{cfg.heroNames[1]}</span>
        </h1>
        <p className="eyebrow mt-8">Invite you to celebrate their wedding</p>
      </Reveal>

      <Reveal delay={0.3} className="mt-12 flex items-center gap-5 text-ink sm:gap-8">
        <span className="eyebrow w-20 border-y border-line py-2 text-right sm:w-28">Sunday</span>
        <span className="text-6xl font-medium leading-none sm:text-7xl">31</span>
        <span className="eyebrow w-20 border-y border-line py-2 text-left sm:w-28">Jan 2027</span>
      </Reveal>
      <Reveal delay={0.4}>
        <p className="mt-4 text-lg italic text-ink-soft">Chennai</p>
      </Reveal>

      <a href="#countdown" className="eyebrow absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-label="Scroll down">
        ↓
      </a>
    </section>
  );
}

export function CountdownSection() {
  return (
    <section id="countdown" className="px-4 py-20 text-center">
      <Reveal>
        <p className="eyebrow">Counting the days</p>
        <p className="mb-10 mt-3 text-2xl italic text-ink-soft">until the bells ring</p>
        <Countdown />
      </Reveal>
    </section>
  );
}

function PersonCard({ who, p, delay }: { who: string; p: SideConfig["first"]["p"]; delay: number }) {
  return (
    <Reveal delay={delay} className="flex-1">
      <div className="relative h-full border border-line bg-white/40 px-6 py-10 text-center">
        <span className="absolute inset-2 border border-line/60" aria-hidden />
        <p className="eyebrow">{who}</p>
        <h3 className="script mt-4 text-5xl text-rose-deep">{p.short}</h3>
        <p className="mt-3 text-2xl font-medium">{p.name}</p>
        <p className="text-lg italic text-ink-soft">
          {p.degree}
          <span className="ml-1.5 not-italic" role="img" aria-label={p.degreeIcon.label}>
            {p.degreeIcon.symbol}
          </span>
        </p>
        <div className="mx-auto my-5 h-px w-12 bg-rose/40" />
        <p className="text-lg">{p.role}</p>
        <p className="text-lg text-ink-soft">{p.org}</p>
        <p className="mt-5 text-base italic text-ink-soft">{p.parents}</p>
        <p className="eyebrow mt-1 !text-[0.6rem]">{p.home}</p>
      </div>
    </Reveal>
  );
}

export function Couple({ cfg }: { cfg: SideConfig }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20">
      <Heading eyebrow="Two hearts, one promise" title="The Couple" />
      <div className="flex flex-col gap-6 md:flex-row md:items-stretch">
        <PersonCard who={cfg.first.who} p={cfg.first.p} delay={0} />
        <PersonCard who={cfg.second.who} p={cfg.second.p} delay={0.15} />
      </div>
    </section>
  );
}

export function Memory({ cfg }: { cfg: SideConfig }) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-14 text-center">
      <Reveal>
        <p className="eyebrow">In loving memory</p>
        <p className="mt-3 text-xl italic text-ink-soft">whose blessings are with us always</p>
        <ul className="mt-8 space-y-5">
          {cfg.inMemory.map((m) => (
            <li key={m.names}>
              <p className="text-2xl">{m.names}</p>
              <p className="eyebrow mt-1 !text-[0.6rem]">{m.side}</p>
            </li>
          ))}
        </ul>
        <Flourish className="mx-auto my-10 w-40" />
        <p className="eyebrow">With the blessings of</p>
        <ul className="mt-6 space-y-5">
          {blessingsOf.map((m) => (
            <li key={m.names}>
              <p className="text-2xl">{m.names}</p>
              <p className="eyebrow mt-1 !text-[0.6rem]">{m.side}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function Celebrants({ cfg }: { cfg: SideConfig }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <Heading eyebrow="Concelebrated High Mass" title="Our Celebrants" />
      <Reveal>
        <p className="mx-auto -mt-4 mb-10 max-w-xl text-center text-xl italic text-ink-soft">
          The Holy Mass will be offered by
        </p>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {cfg.celebrants.map((c) => (
            <li key={c.name} className="border-b border-line pb-4 text-center sm:text-left">
              <p className="text-xl font-medium">{c.name}</p>
              <p className="text-base italic text-ink-soft">{c.role}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-lg italic text-ink-soft">and other priests</p>
      </Reveal>
    </section>
  );
}

export function Footer({ cfg }: { cfg: SideConfig }) {
  return (
    <footer className="relative overflow-hidden border-t border-line px-4 pb-14 pt-20 text-center">
      <Reveal>
        {cfg.compliments && (
          <>
            <p className="eyebrow">With best compliments from</p>
            <ul className="mt-5 space-y-2 text-xl">
              {cfg.compliments.map((c) => (
                <li key={c.name}>
                  {c.name}
                  {c.note && <span className="eyebrow block !text-[0.58rem]">{c.note}</span>}
                </li>
              ))}
            </ul>
            <Flourish className="mx-auto my-10 w-48" />
          </>
        )}
        <p className="eyebrow">For any queries</p>
        <p className="mt-3 text-2xl">{cfg.contact.name}</p>
        {cfg.contact.note && <p className="eyebrow mt-1 !text-[0.6rem]">{cfg.contact.note}</p>}
        <p className="italic text-ink-soft">{cfg.contact.place}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-x-5">
          {cfg.contact.phones.map((ph) => (
            <a key={ph.tel} href={`tel:${ph.tel}`} className="text-xl text-rose-deep underline decoration-rose/40 underline-offset-4">
              {ph.label}
            </a>
          ))}
        </div>
        <p className="script mt-14 text-5xl text-rose-deep">{cfg.footerLine}</p>
        <p className="eyebrow mt-3">31 · 01 · 2027</p>
      </Reveal>
    </footer>
  );
}
