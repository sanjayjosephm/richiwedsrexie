import Envelope from "@/components/Envelope";
import Events from "@/components/Events";
import FallingPetals from "@/components/FallingPetals";
import { FloralDefs } from "@/components/Florals";
import Rsvp from "@/components/Rsvp";
import { Celebrants, Couple, CountdownSection, Footer, Heading, Hero, Memory } from "@/components/Sections";
import Wishes from "@/components/Wishes";
import { approvedWishes } from "@/lib/supabase";
import type { SideConfig } from "@/lib/wedding";

/** The whole invitation page. The groom's and bride's versions differ only in `cfg`. */
export default async function Invitation({ cfg }: { cfg: SideConfig }) {
  const wishes = await approvedWishes();

  return (
    <>
      <FloralDefs />
      <FallingPetals />
      <Envelope names={cfg.shortPair} />
      <main className="relative z-[1]">
        <Hero cfg={cfg} />
        <CountdownSection />
        <Couple cfg={cfg} />
        <Memory cfg={cfg} />

        <section id="celebrations" className="px-4 py-20">
          <Heading eyebrow="Join us for" title="The Celebrations" />
          <Events events={cfg.events} pairName={cfg.pairName} side={cfg.side} />
        </section>

        <Celebrants cfg={cfg} />

        <section id="rsvp" className="bg-blush-soft/60 px-4 py-24">
          <Heading eyebrow="Will you join us?" title="Kindly Respond" />
          <Rsvp side={cfg.side} />
        </section>

        <section id="blessings" className="px-4 py-24">
          <Heading eyebrow="Words of love" title="Blessings" />
          <Wishes initial={wishes} pairName={cfg.pairName} />
        </section>
      </main>
      <Footer cfg={cfg} />
    </>
  );
}
