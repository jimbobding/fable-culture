import Link from "next/link";
import GuessTheFlag from "@/components/shared/games/guess-the-flag/GuessTheFlag";
import { oceaniaMuseumFlags } from "@/data/oceania/flagMuseum/flags";

const featuredFlags = oceaniaMuseumFlags.filter((flag) =>
  ["vanuatu", "papua-new-guinea", "palau", "tonga"].includes(flag.id),
);

export default function GuessTheFlagPage() {
  return (
    <main className="min-h-screen bg-[#e9e1d3] text-[#203d3b]">
      <header className="relative overflow-hidden bg-[#102f35] text-[#f4ead7]">
        {/* Museum navigation */}
        <div className="border-b border-[#bba47a]/30">
          <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
            <Link
              href="/oceania/flag-museum"
              className="text-sm font-bold text-[#d6b36b] transition hover:text-white"
            >
              ← Return to the museum
            </Link>

            <span className="text-xs uppercase tracking-[.25em] text-[#d6b36b]">
              Pacific Museum · Discovery Room
            </span>
          </nav>
        </div>

        {/* Exhibition entrance */}
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-[1fr_0.85fr] lg:py-20">
          {/* Introduction */}
          <div>
            <div className="inline-flex items-center gap-3 border-y border-[#bba47a]/50 py-3">
              <span className="font-serif text-3xl text-[#d6b36b]">01</span>

              <span className="text-xs font-bold uppercase tracking-[.3em] text-[#d6b36b]">
                The investigation collection
              </span>
            </div>

            <h1 className="mt-8 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
              The Flag
              <span className="block italic text-[#d6b36b]">Detective</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#e5dac6]">
              Every flag holds a clue. Examine its colours, shapes and symbols
              to uncover where it belongs. How many can you identify?
            </p>

            <div className="mt-8 flex flex-wrap gap-8 border-t border-[#bba47a]/30 pt-6">
              <div>
                <p className="font-serif text-4xl text-[#d6b36b]">
                  {oceaniaMuseumFlags.length}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest">
                  Flags to investigate
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl text-[#d6b36b]">04</p>
                <p className="mt-1 text-xs uppercase tracking-widest">
                  Possible answers
                </p>
              </div>
            </div>

            <a
              href="#investigation"
              className="mt-8 inline-flex items-center gap-8 border border-[#d6b36b] bg-[#d6b36b] px-7 py-4 font-bold text-[#102f35] transition hover:bg-[#f4ead7]"
            >
              Begin your investigation
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Framed museum evidence board */}
          <div className="relative border-[10px] border-[#806749] bg-[#bba47a] p-2 shadow-2xl">
            <div className="border border-[#806749] bg-[#e9e1d3] p-6 text-[#203d3b] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#a69a84] pb-4">
                <span className="text-xs font-bold uppercase tracking-[.2em]">
                  Museum archives
                </span>

                <span className="font-mono text-xs text-[#806749]">
                  PAC / 001
                </span>
              </div>

              <p className="mt-6 font-serif text-2xl">Unidentified specimens</p>

              <div className="mt-6 grid grid-cols-2 gap-5">
                {featuredFlags.map((flag, index) => (
                  <div
                    key={flag.id}
                    className="border border-[#bba47a] bg-[#f8f3e9] p-3 shadow-md"
                  >
                    <div className="flex aspect-[3/2] items-center justify-center bg-white">
                      <img
                        src={flag.image}
                        alt="Mystery flag specimen"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#bba47a]/50 pt-3">
                      <span className="font-mono text-[10px] uppercase tracking-widest">
                        Exhibit {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="font-serif text-xl text-[#8a6847]">
                        ?
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-[#a69a84] pt-5 text-center font-serif italic text-[#716655]">
                Observe carefully. Every detail matters.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Existing game */}
      <section
        id="investigation"
        className="mx-auto max-w-7xl scroll-mt-6 px-5 py-12"
      >
        <GuessTheFlag title="Your investigation" flags={oceaniaMuseumFlags} />
      </section>
    </main>
  );
}
