"use client";

import Image from "next/image";
import Link from "next/link";

import type { REConfig } from "./types";
import REBeliefExplorer from "./REBeliefExplorer";
import REEnquiry from "./REEnquiry";
import REResourceBoxes from "./REResourceBoxes";

type REPageProps = {
  config: REConfig;
};

export default function REPage({ config }: REPageProps) {
  const { hero, theme } = config;

  if (config.region === "oceania") {
    return <EditorialREPage config={config} />;
  }

  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor: theme.background,
        color: theme.text,
      }}
    >
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[78vh] overflow-hidden">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        {/* Dark image overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Decorative colour wash */}
        <div
          className="absolute inset-y-0 left-0 w-full opacity-70 md:w-3/4"
          style={{
            background: `linear-gradient(to right, ${theme.primary}, transparent)`,
          }}
        />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-between px-6 py-8 sm:px-8 lg:px-10">
          {/* TOP NAV */}
          <div>
            <Link
              href={config.backHref}
              className="inline-flex items-center gap-2 border border-white/30 bg-black/20 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
            >
              <span aria-hidden="true">←</span>
              Back to {config.regionName}
            </Link>
          </div>

          {/* HERO CONTENT */}
          <div className="max-w-4xl pb-8 pt-24">
            {hero.eyebrow && (
              <p
                className="mb-5 text-xs font-black uppercase tracking-[0.35em]"
                style={{ color: theme.accent }}
              >
                {hero.eyebrow}
              </p>
            )}

            <h1 className="max-w-4xl text-6xl font-black uppercase leading-[0.82] tracking-[-0.06em] text-white sm:text-7xl md:text-8xl lg:text-[7rem]">
              {hero.title}
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
              {hero.intro}
            </p>

            {/* MAIN ENQUIRY */}
            <div className="mt-10 max-w-3xl border-l-4 border-white/70 bg-black/25 p-6 backdrop-blur-sm sm:p-8">
              <p
                className="text-xs font-black uppercase tracking-[0.28em]"
                style={{ color: theme.accent }}
              >
                Our big enquiry
              </p>

              <p className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
                {hero.enquiryQuestion}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          JOURNEY INTRO
      ===================================================== */}

      <section className="px-6 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p
                className="text-xs font-black uppercase tracking-[0.3em]"
                style={{ color: theme.secondary }}
              >
                RE · {config.regionName}
              </p>

              <h2 className="mt-4 text-4xl font-black leading-none sm:text-5xl">
                Explore belief,
                <br />
                identity &amp; meaning.
              </h2>
            </div>

            <div>
              <p
                className="max-w-2xl text-base leading-8 sm:text-lg"
                style={{ color: theme.mutedText }}
              >
                Look closely, ask questions and discover how different people
                understand the world. Explore beliefs, traditions, sacred places
                and everyday practices — and think about the questions people
                have asked across generations.
              </p>
            </div>
          </div>

          {/* JOURNEY MARKERS */}
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border md:grid-cols-4">
            {[
              ["01", "Look"],
              ["02", "Think"],
              ["03", "Discover"],
              ["04", "Compare"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="p-6 sm:p-8"
                style={{ backgroundColor: theme.surface }}
              >
                <p
                  className="text-xs font-black"
                  style={{ color: theme.accent }}
                >
                  {number}
                </p>

                <p className="mt-2 text-xl font-black">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          COMPONENTS WILL SLOT IN HERE
      ===================================================== */}
      {config.beliefGroups && config.beliefGroups.length > 0 ? (
        config.beliefGroups.map((group) => (
          <REBeliefExplorer
            key={group.id}
            beliefs={config.beliefs.filter((belief) =>
              group.beliefIds.includes(belief.id)
            )}
            theme={theme}
            eyebrow={group.eyebrow}
            title={group.title}
            intro={group.intro}
          />
        ))
      ) : (
        <REBeliefExplorer beliefs={config.beliefs} theme={theme} />
      )}

      <REEnquiry enquiries={config.enquiries} theme={theme} />

      {config.showResourceBoxes && (
        <REResourceBoxes
          theme={theme}
          religionIds={config.resourceBoxIds}
        />
      )}

      {config.sources && config.sources.length > 0 && (
        <section className="px-6 py-16 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p
              className="text-xs font-black uppercase tracking-[0.3em]"
              style={{ color: theme.secondary }}
            >
              Continue your discovery
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Discover more.
            </h2>

            <p
              className="mt-6 max-w-2xl text-base leading-8"
              style={{ color: theme.mutedText }}
            >
              Explore these educational resources to learn more
              about belief, religion, culture and identity.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {config.sources.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border p-6 transition hover:shadow-md"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.secondary,
                  }}
                >
                  <h3 className="text-lg font-black">
                    {source.label} ↗
                  </h3>

                  {source.organisation && (
                    <p
                      className="mt-3 text-sm"
                      style={{ color: theme.mutedText }}
                    >
                      {source.organisation}
                    </p>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}


function EditorialREPage({ config }: REPageProps) {
  const { hero, theme } = config;

  return (
    <main className="min-h-screen bg-[#F7F1E5] text-[#392D24]">
      <header className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
        <Link
          href={config.backHref}
          className="text-sm font-semibold text-[#98613D] hover:underline"
        >
          ← Back to {config.regionName}
        </Link>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div className="py-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#98613D]">
              {config.regionName} · Religion &amp; Worldviews
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
              Belief, culture
              <br />
              &amp; identity.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#67584B]">
              {hero.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-5">
              <a
                href="#regional-beliefs"
                className="rounded-full bg-[#253E42] px-6 py-3 font-semibold text-white"
              >
                Explore beliefs
              </a>

              {config.showResourceBoxes && (
                <a
                  href="#re-resource-boxes"
                  className="px-2 py-3 font-semibold text-[#98613D] underline underline-offset-4"
                >
                  Visit our resource boxes →
                </a>
              )}
            </div>
          </div>

          <figure>
            <div className="relative aspect-[5/4] overflow-hidden rounded-t-[45%]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[#67584B]">
              {hero.imageAlt}
            </figcaption>
          </figure>
        </div>
      </header>

      <div id="regional-beliefs" className="scroll-mt-24">
        {config.beliefGroups?.map((group) => (
          <REBeliefExplorer
            key={group.id}
            beliefs={config.beliefs.filter((belief) =>
              group.beliefIds.includes(belief.id)
            )}
            theme={theme}
            eyebrow={group.eyebrow}
            title={group.title}
            intro={group.intro}
            editorial
          />
        ))}
      </div>

      {config.showResourceBoxes && (
        <REResourceBoxes
          theme={theme}
          religionIds={config.resourceBoxIds}
        />
      )}

      {config.enquiries.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
          <details className="border-y border-[#C7AF8D] py-6">
            <summary className="cursor-pointer font-serif text-2xl">
              Something to think about
            </summary>

            <p className="mt-4 text-lg leading-7 text-[#67584B]">
              {hero.enquiryQuestion}
            </p>

            <REEnquiry
              enquiries={config.enquiries}
              theme={theme}
              compact
            />
          </details>
        </section>
      )}

      {config.sources && config.sources.length > 0 && (
        <footer className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
          <h2 className="font-serif text-2xl">
            Further reading
          </h2>

          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {config.sources.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#98613D] underline underline-offset-4"
              >
                {source.label} ↗
              </a>
            ))}
          </div>
        </footer>
      )}
    </main>
  );
}
