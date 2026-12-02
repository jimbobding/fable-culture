import Link from "next/link";
import FlagMapGame from "@/components/shared/games/flag-map/FlagMapGame";
import { oceaniaMuseumFlags } from "@/data/oceania/flagMuseum/flags";
import { oceaniaFlagMapConfig } from "@/data/oceania/flagMuseum/mapChallenge";

export default function MatchTheFlagPage() {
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

        {/* Expedition entrance */}
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-[1fr_0.85fr] lg:py-20">
          {/* Expedition introduction */}
          <div>
            <div className="inline-flex items-center gap-3 border-y border-[#bba47a]/50 py-3">
              <span className="font-serif text-3xl text-[#d6b36b]">02</span>

              <span className="text-xs font-bold uppercase tracking-[.3em] text-[#d6b36b]">
                The cartography collection
              </span>
            </div>

            <h1 className="mt-8 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
              The Pacific
              <span className="block italic text-[#d6b36b]">Navigator</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#e5dac6]">
              Across the world's largest ocean lies a remarkable collection of
              islands, nations and territories. Your mission is to navigate the
              Pacific and return every flag to its geographical home.
            </p>

            <div className="mt-8 flex flex-wrap gap-8 border-t border-[#bba47a]/30 pt-6">
              <div>
                <p className="font-serif text-4xl text-[#d6b36b]">
                  {oceaniaMuseumFlags.length}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest">
                  Flags to locate
                </p>
              </div>

              <div>
                <p className="font-serif text-4xl text-[#d6b36b]">04</p>
                <p className="mt-1 text-xs uppercase tracking-widest">
                  Geographical galleries
                </p>
              </div>
            </div>

            <a
              href="#expedition"
              className="mt-8 inline-flex items-center gap-8 border border-[#d6b36b] bg-[#d6b36b] px-7 py-4 font-bold text-[#102f35] transition hover:bg-[#f4ead7]"
            >
              Begin your expedition
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Framed cartographic exhibit */}
          <div className="relative border-[10px] border-[#806749] bg-[#bba47a] p-2 shadow-2xl">
            <div className="border border-[#806749] bg-[#e9e1d3] p-6 text-[#203d3b] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#a69a84] pb-4">
                <span className="text-xs font-bold uppercase tracking-[.2em]">
                  Cartographic archives
                </span>

                <span className="font-mono text-xs text-[#806749]">
                  PAC / 002
                </span>
              </div>

              <p className="mt-6 font-serif text-2xl">Charting the Pacific</p>

              {/* Compass decoration */}
              <div className="relative mt-6 border border-[#bba47a] bg-[#f8f3e9] p-3 shadow-md">
                <img
                  src={oceaniaFlagMapConfig.mapImage}
                  alt="Geographical map of Oceania and the Pacific islands"
                  className="aspect-square w-full object-contain"
                />

                <div
                  aria-hidden="true"
                  className="absolute right-5 top-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#806749] bg-[#f4ead7]/95 text-[#806749] shadow-md"
                >
                  <svg viewBox="0 0 100 100" className="h-14 w-14">
                    <circle
                      cx="50"
                      cy="50"
                      r="32"
                      fill="none"
                      stroke="currentColor"
                    />
                    <path
                      d="M50 15 L57 43 L85 50 L57 57 L50 85 L43 57 L15 50 L43 43 Z"
                      fill="currentColor"
                    />
                    <path d="M50 15 L50 50 L43 43 Z" fill="#203d3b" />
                    <text
                      x="50"
                      y="11"
                      textAnchor="middle"
                      fontSize="11"
                      fill="currentColor"
                    >
                      N
                    </text>
                  </svg>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                {["Australasia", "Melanesia", "Micronesia", "Polynesia"].map(
                  (region) => (
                    <div
                      key={region}
                      className="border border-[#bba47a] bg-[#f8f3e9] px-2 py-3"
                    >
                      <p className="font-serif text-sm">{region}</p>
                    </div>
                  ),
                )}
              </div>

              <p className="mt-7 border-t border-[#a69a84] pt-5 text-center font-serif italic text-[#716655]">
                Every island has a story. Every flag has a home.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Existing map game */}
      <section
        id="expedition"
        className="mx-auto max-w-7xl scroll-mt-6 px-5 py-12"
      >
        <FlagMapGame
          title="Your expedition"
          flags={oceaniaMuseumFlags}
          {...oceaniaFlagMapConfig}
        />
      </section>
    </main>
  );
}
