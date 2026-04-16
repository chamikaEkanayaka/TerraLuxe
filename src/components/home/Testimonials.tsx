import Image from "next/image";

const TESTIMONIALS = [
  {
    quote:
      "They listened before they showed us a single listing. The home we chose felt inevitable—in the best way.",
    name: "Chamara & Dilini Wickramasinghe",
    property: "The Crest Residences",
    avatar: "/Images/AgentAvatar1.png",
  },
  {
    quote:
      "Quiet confidence at every step. We never wondered where we stood, or what came next.",
    name: "Harsha Gunasekera",
    property: "Villa Serenity",
    avatar: "/Images/AgentAvatar2.png",
  },
  {
    quote:
      "Colombo is a small city at the top. Terra Luxe moves through it with grace—and gets results.",
    name: "Priyanka Seneviratne",
    property: "Ocean Pearl Tower",
    avatar: "/Images/AgentAvatar3.png",
  },
] as const;

export function Testimonials() {
  return (
    <section
      id="client-stories"
      className="w-full scroll-mt-28 bg-[#1C1C1E] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-16 text-center md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C1714F]">
            Client Stories
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.85rem,4.5vw,2.85rem)] font-bold leading-tight tracking-tight text-white">
            Words From Our Clients
          </h2>
        </header>

        <div className="flex flex-col gap-20 md:gap-24 lg:gap-28">
          {TESTIMONIALS.map((t, i) => {
            const alignRight = i % 2 === 1;
            return (
              <blockquote
                key={t.name}
                className={`w-full max-w-[min(100%,42rem)] ${alignRight ? "ml-auto text-right" : "mr-auto text-left"}`}
              >
                <span
                  className={`block font-serif text-[clamp(3.5rem,11vw,6.5rem)] font-bold leading-[0.85] text-[#C1714F] ${alignRight ? "ml-auto w-fit" : ""}`}
                  aria-hidden
                >
                  “
                </span>
                <p className="font-serif text-[clamp(1.35rem,3.2vw,1.85rem)] font-medium leading-relaxed tracking-tight text-white md:leading-relaxed">
                  {t.quote}
                </p>

                <div
                  className={`my-8 h-px max-w-xs bg-[#C1714F]/70 ${alignRight ? "ml-auto" : ""}`}
                  aria-hidden
                />

                <footer
                  className={
                    alignRight
                      ? "flex items-center justify-end gap-4"
                      : "flex items-center gap-4"
                  }
                >
                  {alignRight ? (
                    <>
                      <cite className="min-w-0 not-italic">
                        <span className="block text-right font-semibold text-white">
                          {t.name}
                        </span>
                        <span className="mt-1 block text-right text-sm font-medium text-[#C1714F]">
                          {t.property}
                        </span>
                      </cite>
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#C1714F]">
                        <Image
                          src={t.avatar}
                          alt={t.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#C1714F]">
                        <Image
                          src={t.avatar}
                          alt={t.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <cite className="min-w-0 not-italic">
                        <span className="block font-semibold text-white">
                          {t.name}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-[#C1714F]">
                          {t.property}
                        </span>
                      </cite>
                    </>
                  )}
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
