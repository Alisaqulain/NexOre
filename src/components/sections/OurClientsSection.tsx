import { HOME_INFO_BLOCKS, OUR_CLIENTS_LOGOS } from "@/lib/constants";
import { FadeUp } from "@/components/ui/simple-motion";

const clientsDescription =
  HOME_INFO_BLOCKS.find((block) => block.title === "CLIENTS")?.description ?? "";

function KenoLogo() {
  return (
    <div className="flex flex-col items-center text-white" aria-label="KENO">
      <svg width="48" height="40" viewBox="0 0 48 40" fill="none" aria-hidden>
        <path d="M8 4L24 20L8 36V4Z" fill="currentColor" />
        <path d="M24 4L40 20L24 36V4Z" fill="currentColor" opacity="0.85" />
      </svg>
      <span className="mt-2 font-heading text-xl font-bold tracking-[0.35em]">KENO</span>
    </div>
  );
}

function BlackRockLogo() {
  return (
    <span
      className="font-serif text-3xl font-semibold tracking-tight text-white md:text-4xl"
      aria-label="BlackRock"
    >
      BlackRock
    </span>
  );
}

function DmcLogo() {
  return (
    <div className="flex items-center gap-3 text-white" aria-label="DMC">
      <span className="font-heading text-4xl font-bold tracking-wide md:text-5xl">DMC</span>
      <div className="flex flex-col gap-1.5">
        <span className="block h-0.5 w-8 bg-white md:w-10" />
        <span className="block h-0.5 w-10 bg-white md:w-12" />
        <span className="block h-0.5 w-7 bg-white md:w-9" />
      </div>
    </div>
  );
}

function AthosLogo() {
  return (
    <div className="flex items-center text-white" aria-label="Athos">
      <span className="relative mr-0.5 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white md:h-12 md:w-12">
        <span className="font-serif text-2xl font-bold md:text-3xl">A</span>
      </span>
      <span className="font-serif text-3xl font-normal tracking-tight md:text-4xl">thos</span>
    </div>
  );
}

const LOGO_COMPONENTS = {
  keno: KenoLogo,
  blackrock: BlackRockLogo,
  dmc: DmcLogo,
  athos: AthosLogo,
} as const;

export function OurClientsSection() {
  return (
    <section id="our-clients" className="scroll-mt-28 bg-black py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <FadeUp className="mb-10 text-center md:mb-14">
          <h2 className="font-heading text-2xl font-bold uppercase tracking-[0.2em] text-white md:text-3xl">
            Our Clients
          </h2>
        </FadeUp>

        <FadeUp delay={80}>
          <p className="mx-auto mb-12 max-w-3xl text-center text-sm leading-relaxed text-gray-400 md:mb-16 md:text-base">
            {clientsDescription}
          </p>
        </FadeUp>

        <FadeUp delay={160}>
          <ul className="grid grid-cols-2 items-center justify-items-center gap-10 md:grid-cols-4 md:gap-8">
            {OUR_CLIENTS_LOGOS.map((client) => {
              const Logo = LOGO_COMPONENTS[client.id];
              return (
                <li key={client.id} className="flex min-h-[72px] items-center justify-center">
                  <Logo />
                </li>
              );
            })}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
