"use client";

import { useState } from "react";
import type { REArtefact } from "./artefactTypes";
import type { RETheme } from "./types";

type Props = {
  artefacts: REArtefact[];
  theme: RETheme;
};

function safeResearchUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());

    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password
    ) {
      return url.href;
    }
  } catch {
    // Books and other non-URL references remain plain text.
  }

  return null;
}

export default function REArtefactGallery({ artefacts }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedArtefact = artefacts.find(
    (artefact) => artefact.id === selectedId,
  );

  if (artefacts.length === 0) {
    return (
      <div className="overflow-hidden rounded-2xl bg-[#E8DDCA]">
        <div className="bg-gradient-to-b from-[#F4EBDD] to-[#DCCAB0] px-5 pt-8 sm:px-10">
          <div className="mx-auto grid max-w-4xl grid-cols-3 items-end gap-3 sm:gap-8">
            {[1, 2, 3].map((number) => (
              <div
                key={number}
                className="flex aspect-square flex-col items-center justify-center rounded-t-lg border-2 border-dashed border-[#A58B69] bg-[#F8F0DB]/40"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 48 48"
                  className="h-8 w-8 text-[#896344] sm:h-12 sm:w-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M24 10 V38 M10 24 H38" />
                </svg>

                <span className="mt-3 hidden text-xs font-semibold text-[#67584B] sm:block">
                  Awaiting discovery
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="h-3 bg-[#B38B60]" />

        <div className="grid grid-cols-3 gap-3 bg-[#795638] px-5 py-4 sm:gap-8 sm:px-10">
          {[1, 2, 3].map((number) => (
            <div
              key={number}
              className="rounded-sm bg-[#F8F0DB] px-2 py-3 text-center shadow-sm"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#67584B]">
                Exhibit 0{number}
              </p>
              <p className="mt-1 text-xs text-[#493625]">
                Coming soon
              </p>
            </div>
          ))}
        </div>

        <div className="px-6 py-7 text-center">
          <h4 className="font-serif text-2xl text-[#493625] sm:text-3xl">
            Our museum is waiting for you
          </h4>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#67584B]">
            What will be the first object on our shelves?
            Explore the resource box and help us build our collection.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {artefacts.map((artefact) => (
          <button
            key={artefact.id}
            type="button"
            aria-expanded={selectedId === artefact.id}
            aria-controls="re-artefact-details"
            onClick={() =>
              setSelectedId((current) =>
                current === artefact.id ? null : artefact.id,
              )
            }
            className="group overflow-hidden rounded-t-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#98613D]"
          >
            <div className="relative bg-gradient-to-b from-[#F4EBDD] to-[#DCCAB0] px-5 pb-2 pt-8">
              <img
                src={artefact.imageUrl}
                alt={artefact.title}
                loading="lazy"
                className="relative z-10 aspect-square w-full object-contain drop-shadow-lg motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2"
              />

              <div className="mx-auto h-3 w-3/4 rounded-[50%] bg-[#59432D]/15 blur-sm" />
            </div>

            <div className="h-3 bg-[#B38B60]" />

            <div className="bg-[#795638] px-5 pb-5 pt-3 shadow-md">
              <div className="rounded-sm bg-[#F8F0DB] px-4 py-3 text-center shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A7157]">
                  Fable House Collection
                </p>

                <h4 className="mt-1 text-lg font-bold text-[#392D24]">
                  {artefact.title}
                </h4>

                <p className="mt-2 text-xs font-medium text-[#98613D]">
                  {selectedId === artefact.id
                    ? "Close exhibit"
                    : "Explore exhibit →"}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div id="re-artefact-details">
        {selectedArtefact && (
          <article className="relative overflow-hidden rounded-2xl bg-[#F4EBDD] shadow-sm">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close artefact details"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#634A35] text-xl text-white"
            >
              ×
            </button>

            <div className="grid md:grid-cols-2">
              <div className="flex items-center justify-center bg-[#E4D7C3] p-8">
                <img
                  src={selectedArtefact.imageUrl}
                  alt={selectedArtefact.title}
                  className="max-h-[420px] w-full object-contain"
                />
              </div>

              <div className="p-8 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#98613D]">
                  Our artefact collection
                </p>

                <h3 className="mt-4 text-3xl font-black text-[#392D24]">
                  {selectedArtefact.title}
                </h3>

                <p className="mt-2 text-sm font-bold capitalize text-[#98613D]">
                  {selectedArtefact.religionId}
                </p>

                <p className="mt-6 whitespace-pre-line leading-8 text-[#67584B]">
                  {selectedArtefact.description}
                </p>

                {selectedArtefact.sources && (
                  <div className="mt-6 border-t border-[#C7AF8D] pt-5">
                    <h4 className="font-serif text-xl">
                      Research sources
                    </h4>

                    <ul className="mt-3 space-y-2 text-sm leading-6">
                      {selectedArtefact.sources
                        .split("\n")
                        .map((source) => source.trim())
                        .filter(Boolean)
                        .map((source, index) => {
                          const href = safeResearchUrl(source);

                          return (
                            <li key={index} className="break-words">
                              {href ? (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#98613D] underline underline-offset-4"
                                >
                                  {source}
                                </a>
                              ) : (
                                <span>{source}</span>
                              )}
                            </li>
                          );
                        })}
                    </ul>
                  </div>
                )}

                {selectedArtefact.question && (
                  <div className="mt-6 border-t border-[#C7AF8D] pt-5">
                    <h4 className="font-serif text-xl">
                      What else could we discover?
                    </h4>
                    <p className="mt-3 whitespace-pre-line leading-7">
                      {selectedArtefact.question}
                    </p>
                  </div>
                )}

                <p className="mt-8 text-xs font-bold uppercase tracking-widest text-[#98613D]">
                  Discovered by our pupils
                </p>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
