"use client";

import Image from "next/image";
import { useState } from "react";

import type { REBelief, RETheme } from "./types";

type REBeliefExplorerProps = {
  beliefs: REBelief[];
  theme: RETheme;
  eyebrow?: string;
  title?: string;
  intro?: string;
  editorial?: boolean;
};

export default function REBeliefExplorer({
  beliefs,
  theme,
  eyebrow,
  title,
  intro,
  editorial = false,
}: REBeliefExplorerProps) {
  const [activeId, setActiveId] = useState(beliefs[0]?.id ?? "");

  if (beliefs.length === 0) {
    return null;
  }

  if (editorial) {
    return (
      <EditorialBeliefs
        beliefs={beliefs}
        theme={theme}
        eyebrow={eyebrow}
        title={title}
        intro={intro}
      />
    );
  }

  const activeBelief =
    beliefs.find((belief) => belief.id === activeId) ?? beliefs[0];

  return (
    <section className="px-6 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* ===================================================
            SECTION INTRO
        =================================================== */}

        <div className="mb-12 max-w-3xl">
          <p
            className="text-xs font-black uppercase tracking-[0.3em]"
            style={{ color: theme.secondary }}
          >
            {eyebrow ?? "Explore beliefs & worldviews"}
          </p>

          <h2 className="mt-4 text-4xl font-black leading-none sm:text-5xl">
            {title ?? (
              <>
                Different ways of
                <br />
                understanding the world.
              </>
            )}
          </h2>

          <p
            className="mt-6 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: theme.mutedText }}
          >
            {intro ??
              "Belief is not the same for everyone. Choose a tradition or worldview to explore some of its ideas, practices and connections to people and place."}
          </p>
        </div>

        {/* ===================================================
            EXPLORER
        =================================================== */}

        <div className="grid overflow-hidden border lg:grid-cols-[0.38fr_0.62fr]">
          {/* LEFT — CHOICES */}

          <div
            className="border-b lg:border-b-0 lg:border-r"
            style={{
              backgroundColor: theme.surfaceAlt,
              borderColor: theme.secondary,
            }}
          >
            <div className="p-5 sm:p-6">
              <p
                className="text-xs font-black uppercase tracking-[0.24em]"
                style={{ color: theme.secondary }}
              >
                Choose a story
              </p>
            </div>

            <div>
              {beliefs.map((belief, index) => {
                const isActive = belief.id === activeBelief.id;

                return (
                  <button
                    key={belief.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(belief.id)}
                    className="group flex w-full items-center gap-4 border-t px-5 py-5 text-left transition sm:px-6"
                    style={{
                      backgroundColor: isActive
                        ? theme.primary
                        : theme.surfaceAlt,
                      borderColor: theme.secondary,
                      color: isActive ? "#ffffff" : theme.text,
                    }}
                  >
                    <span
                      className="text-xs font-black"
                      style={{
                        color: isActive ? theme.accent : theme.secondary,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1">
                      <span className="block text-lg font-black leading-tight">
                        {belief.title}
                      </span>

                      {belief.subtitle && (
                        <span
                          className="mt-1 block text-xs leading-5"
                          style={{
                            color: isActive
                              ? "rgba(255,255,255,0.72)"
                              : theme.mutedText,
                          }}
                        >
                          {belief.subtitle}
                        </span>
                      )}
                    </span>

                    <span
                      className={`text-xl transition ${
                        isActive ? "translate-x-1" : "group-hover:translate-x-1"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT — ACTIVE STORY */}

          <article
            className="relative min-h-[620px] overflow-hidden"
            style={{ backgroundColor: theme.surface }}
          >
            {activeBelief.image && (
              <>
                <Image
                  key={activeBelief.image}
                  src={activeBelief.image}
                  alt={activeBelief.imageAlt ?? activeBelief.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 62vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/15" />
              </>
            )}

            {!activeBelief.image && (
              <div
                className="absolute inset-0"
                style={{ backgroundColor: theme.primary }}
              />
            )}

            <div className="relative flex min-h-[620px] flex-col justify-end p-7 text-white sm:p-10 lg:p-12">
              <p
                className="text-xs font-black uppercase tracking-[0.28em]"
                style={{ color: theme.accent }}
              >
                Explore
              </p>

              <h3 className="mt-3 max-w-3xl text-4xl font-black leading-none sm:text-5xl">
                {activeBelief.title}
              </h3>

              {activeBelief.subtitle && (
                <p className="mt-3 text-sm font-bold text-white/65">
                  {activeBelief.subtitle}
                </p>
              )}

              <p className="mt-6 max-w-3xl text-base leading-8 text-white/85">
                {activeBelief.summary}
              </p>

              {/* KEY IDEAS */}

              {activeBelief.keyIdeas.length > 0 && (
                <div className="mt-8">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-white/55">
                    Key ideas
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeBelief.keyIdeas.map((idea) => (
                      <span
                        key={idea}
                        className="border border-white/25 bg-black/25 px-3 py-2 text-xs font-bold backdrop-blur-sm"
                      >
                        {idea}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* PLACES */}

              {activeBelief.places && activeBelief.places.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span
                    className="text-xs font-black uppercase tracking-[0.2em]"
                    style={{ color: theme.accent }}
                  >
                    Explore in
                  </span>

                  {activeBelief.places.map((place) => (
                    <span
                      key={place}
                      className="text-xs font-bold text-white/75"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              )}

              {/* CLASSROOM RESOURCE BOX */}

              {activeBelief.resourceBoxId && (
                <div className="mt-8 max-w-3xl border border-white/30 bg-black/40 p-5 backdrop-blur-sm">
                  <p
                    className="text-xs font-black uppercase tracking-[0.2em]"
                    style={{ color: theme.accent }}
                  >
                    From the website to the classroom
                  </p>

                  <h4 className="mt-3 text-xl font-black">
                    Explore the {activeBelief.title} Resource Box
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-white/85">
                    Find the corresponding Fable RE Resource Box.
                    Choose an object and discover what it is, how it is
                    used and why it is important.
                  </p>

                  <a
                    href={`#resource-box-${activeBelief.resourceBoxId}`}
                    className="mt-4 inline-block text-sm font-bold underline underline-offset-4"
                  >
                    Explore the resource box →
                  </a>
                </div>
              )}

              {/* EDUCATIONAL SOURCES */}

              {activeBelief.sources &&
                activeBelief.sources.length > 0 && (
                  <div className="mt-8 max-w-3xl">
                    <p
                      className="text-xs font-black uppercase tracking-[0.2em]"
                      style={{ color: theme.accent }}
                    >
                      Discover more
                    </p>

                    <ul className="mt-3 space-y-3">
                      {activeBelief.sources.map((source) => (
                        <li key={source.href}>
                          <a
                            href={source.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-white underline underline-offset-4"
                          >
                            {source.label} ↗
                          </a>

                          {source.organisation && (
                            <p className="mt-1 text-xs text-white/65">
                              {source.organisation}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* IMPORTANT CONTEXT */}

              {activeBelief.importantNote && (
                <div className="mt-8 max-w-3xl border-l-4 border-white/40 bg-black/30 p-5 backdrop-blur-sm">
                  <p
                    className="text-xs font-black uppercase tracking-[0.2em]"
                    style={{ color: theme.accent }}
                  >
                    Important context
                  </p>

                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {activeBelief.importantNote}
                  </p>
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}


function EditorialBeliefs({
  beliefs,
  eyebrow,
  title,
  intro,
}: REBeliefExplorerProps) {
  return (
    <section className="px-6 py-12 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#98613D]">
            {eyebrow ?? "Beliefs and traditions"}
          </p>

          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            {title ?? "Explore different beliefs"}
          </h2>

          {intro && (
            <p className="mt-4 leading-7 text-[#67584B]">
              {intro}
            </p>
          )}
        </header>

        <div className="space-y-10">
          {beliefs.map((belief, index) => (
            <article
              key={belief.id}
              className="grid items-center gap-7 border-t border-[#D6C7B0] pt-8 md:grid-cols-2"
            >
              {belief.image && (
                <figure className={index % 2 ? "md:order-2" : ""}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                    <Image
                      src={belief.image}
                      alt={belief.imageAlt ?? belief.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  {belief.imageAlt && (
                    <figcaption className="mt-2 text-xs text-[#67584B]">
                      {belief.imageAlt}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className={!belief.image ? "md:col-span-2" : ""}>
                {belief.subtitle && (
                  <p className="text-sm font-semibold text-[#98613D]">
                    {belief.subtitle}
                  </p>
                )}

                <h3 className="mt-2 font-serif text-3xl sm:text-4xl">
                  {belief.title}
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-7 text-[#67584B]">
                  {belief.summary}
                </p>

                {belief.places && belief.places.length > 0 && (
                  <p className="mt-4 text-sm font-semibold text-[#98613D]">
                    {belief.places.join(" · ")}
                  </p>
                )}

                {belief.keyIdeas.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#67584B]">
                      Key words
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-2">
                      {belief.keyIdeas.map((idea) => (
                        <li
                          key={idea}
                          className="rounded-full px-4 py-2 text-xs font-semibold text-[#493625]"
                          style={{
                            backgroundColor:
                              belief.resourceBoxId === "hinduism"
                                ? "#EAD2BE"
                                : belief.resourceBoxId === "christianity"
                                  ? "#E8D9BC"
                                  : "#DCE3D3",
                          }}
                        >
                          {idea}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {belief.importantNote && (
                  <p className="mt-5 border-l-2 border-[#D6AC64] pl-4 text-sm leading-6 text-[#67584B]">
                    {belief.importantNote}
                  </p>
                )}

                {Boolean(belief.sources?.length) && (
                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#67584B]">
                      Explore further
                    </p>
                    {belief.sources?.map((source) => (
                      <a
                        key={source.href}
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-lg bg-[#EDE4D5] px-4 py-3 text-sm font-semibold text-[#634A35] transition-colors hover:bg-[#E3D4BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98613D]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 5 C8 2 4 3 2 4 V19 C6 17 9 18 12 21 C15 18 18 17 22 19 V4 C18 2 15 3 12 5 Z M12 5 V21" />
                        </svg>
                        <span className="flex-1">
                          {source.label}
                        </span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}

                {belief.resourceBoxId && (
                  <a
                    href={`#resource-box-${belief.resourceBoxId}`}
                    className="group mt-6 flex items-center gap-4 rounded-xl p-4 text-[#493625] motion-safe:transition-transform motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98613D]"
                    style={{
                      backgroundColor:
                        belief.resourceBoxId === "hinduism"
                          ? "#EAD2BE"
                          : "#E8D9BC",
                    }}
                  >
                    <svg
                      viewBox="0 0 80 80"
                      className="h-16 w-16 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 31 L40 45 L72 31 V59 L40 74 L8 59 Z"
                        fill="#C6A87B"
                        stroke="#77634D"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M40 45 L72 31 V59 L40 74 Z"
                        fill="#A88960"
                      />
                      <path
                        d="M8 31 L40 16 L72 31 L40 45 Z"
                        fill="#78634E"
                      />
                      <path
                        d="M5 18 L37 3 L69 18 L37 33 Z"
                        fill="#E5CB9F"
                        stroke="#77634D"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <span className="flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-[#67584B]">
                        From our upstairs library
                      </span>
                      <span className="mt-1 block text-lg font-bold">
                        Open the {belief.title} resource box
                      </span>
                      <span className="mt-1 block text-sm">
                        Real objects. Your discoveries.
                      </span>
                    </span>

                    <span className="text-2xl" aria-hidden="true">
                      →
                    </span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
