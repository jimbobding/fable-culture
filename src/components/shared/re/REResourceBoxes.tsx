"use client";

import { useEffect, useState } from "react";
import type { REReligionId, RETheme } from "./types";
import type { REArtefact } from "./artefactTypes";
import REArtefactGallery from "./REArtefactGallery";
import REArtefactSubmissionForm from "./REArtefactSubmissionForm";

import {
  submitREArtefact,
  subscribeToREArtefacts,
} from "@/app/lib/reArtefacts";

// Enable only after Firebase security testing.
const RE_ARTEFACTS_ENABLED: boolean = true;

type ResourceBox = {
  id: REReligionId;
  title: string;
  symbol: string;
  colour: string;
  description: string;
};

const resourceBoxes: ResourceBox[] = [
  {
    id: "christianity",
    title: "Christianity",
    symbol: "✝",
    colour: "#DCC5A1",
    description:
      "Christians follow the life and teachings of Jesus Christ. Explore objects connected to worship, prayer and celebrations.",
  },
  {
    id: "islam",
    title: "Islam",
    symbol: "☪",
    colour: "#B9C9AC",
    description:
      "Muslims believe in one God, known in Arabic as Allah. Discover objects connected to prayer, worship and Islamic traditions.",
  },
  {
    id: "hinduism",
    title: "Hinduism",
    symbol: "ॐ",
    colour: "#E5B58C",
    description:
      "Hinduism includes many traditions and ways of worship. Explore objects connected to devotion, festivals and spiritual life.",
  },
  {
    id: "buddhism",
    title: "Buddhism",
    symbol: "☸",
    colour: "#E5CB8C",
    description:
      "Buddhism follows teachings associated with the Buddha, exploring wisdom, compassion and ways to overcome suffering.",
  },
  {
    id: "sikhism",
    title: "Sikhism",
    symbol: "☬",
    colour: "#B5C8D6",
    description:
      "Sikhism teaches belief in one God, equality and service to others. Discover objects connected to Sikh faith and identity.",
  },
  {
    id: "judaism",
    title: "Judaism",
    symbol: "✡",
    colour: "#C9BED9",
    description:
      "Judaism is an ancient religious tradition connected to Jewish history, faith and identity. Explore objects used in worship and celebrations.",
  },
];

const libraryTheme: RETheme = {
  background: "#F5EFE4",
  surface: "#FFFCF6",
  surfaceAlt: "#E9DFCF",
  text: "#392D24",
  mutedText: "#67584B",
  primary: "#634A35",
  secondary: "#98613D",
  accent: "#D6AC64",
};

type REResourceBoxesProps = {
  theme: RETheme;
  religionIds?: REReligionId[];
};

function BoxIllustration({
  box,
  open,
}: {
  box: ResourceBox;
  open: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 155"
      className="mx-auto w-full max-w-[170px] overflow-visible"
      aria-hidden="true"
    >
      <ellipse
        cx="90" cy="141" rx="68" ry="8"
        fill="#59432D" opacity=".12"
      />

      <path
        d="M18 53 L90 86 L90 139 L18 106 Z"
        fill={box.colour}
        stroke="#77634D"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M90 86 L162 53 L162 106 L90 139 Z"
        fill={box.colour}
        stroke="#77634D"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M90 86 L162 53 L162 106 L90 139 Z"
        fill="#000000"
        opacity=".12"
      />

      <path
        d="M18 53 L90 20 L162 53 L90 86 Z"
        fill="#78634E"
        stroke="#77634D"
        strokeWidth="2"
      />

      <g
        className="motion-safe:transition-transform motion-safe:duration-300"
        style={{
          transform: open
            ? "translateY(-20px) rotate(-5deg)"
            : "translateY(0)",
          transformOrigin: "90px 53px",
        }}
      >
        <path
          d="M15 50 L90 16 L165 50 L90 85 Z"
          fill={box.colour}
          stroke="#77634D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        <text
          x="90"
          y="63"
          fontSize="38"
          textAnchor="middle"
          fill="#392D24"
          fontFamily="Arial Unicode MS, Noto Sans Symbols 2, serif"
        >
          {box.symbol + "\uFE0E"}
        </text>
      </g>

      <path
        d="M112 93 L140 80 L140 92 L112 105 Z"
        fill="#F8E7BC"
        stroke="#77634D"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function REResourceBoxes(
  { religionIds }: REResourceBoxesProps,
) {
  const [artefacts, setArtefacts] = useState<REArtefact[]>([]);
  const [selectedId, setSelectedId] =
    useState<REReligionId | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(RE_ARTEFACTS_ENABLED);
  const [error, setError] = useState("");

  const visibleBoxes = resourceBoxes.filter(
    (box) => !religionIds || religionIds.includes(box.id),
  );

  const selectedBox = visibleBoxes.find(
    (box) => box.id === selectedId,
  );

  const selectedArtefacts = artefacts.filter(
    (artefact) => artefact.religionId === selectedId,
  );

  useEffect(() => {
    if (!RE_ARTEFACTS_ENABLED) return;

    return subscribeToREArtefacts(
      (items) => {
        setArtefacts(items);
        setLoading(false);
        setError("");
      },
      () => {
        setLoading(false);
        setError("Unable to load artefacts. Please try again later.");
      },
    );
  }, []);

  useEffect(() => {
    function handleHash() {
      const id = window.location.hash.replace(
        "#resource-box-",
        "",
      );

      const box = visibleBoxes.find(
        (item) => item.id === id,
      );

      if (box) {
        setSelectedId(box.id);
        setShowForm(false);
      }
    }

    handleHash();
    window.addEventListener("hashchange", handleHash);

    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, [religionIds]);

  function selectBox(id: REReligionId) {
    const nextId = selectedId === id ? null : id;
    setShowForm(false);
    setSelectedId(nextId);

    window.history.replaceState(
      window.history.state,
      "",
      nextId
        ? `#resource-box-${nextId}`
        : "#re-resource-boxes",
    );
  }

  return (
    <section
      id="re-resource-boxes"
      className="scroll-mt-24 bg-[#F5EFE4] px-6 py-14 text-[#392D24] sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#98613D]">
            Fable House · Upstairs Library
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
            What&apos;s inside the box?
          </h2>

          <p className="mt-4 text-lg text-[#67584B]">
            Real objects. Real research. Your discoveries.
          </p>

          <p className="mt-2 text-sm text-[#67584B]">
            Head upstairs to the library. Open a resource box and see what you can discover.
          </p>
        </header>

        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {visibleBoxes.map((box) => (
            <button
              key={box.id}
              id={`resource-box-${box.id}`}
              type="button"
              aria-expanded={selectedId === box.id}
              aria-controls="re-selected-resource-box"
              onClick={() => selectBox(box.id)}
              className="group w-[145px] sm:w-[180px] scroll-mt-24 rounded-xl p-2 text-center focus-visible:ring-2 focus-visible:ring-[#98613D] disabled:cursor-default"
            >
              <div className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2">
                <BoxIllustration
                  box={box}
                  open={selectedId === box.id}
                />
              </div>

              <span className="mt-3 block text-lg font-bold">
                {box.title}
              </span>

              <span className="mt-1 block text-sm text-[#98613D]">
                {selectedId === box.id
                  ? "Close box"
                  : "Open box"}
              </span>
            </button>
          ))}
        </div>

        {!selectedBox && (
          <p className="mt-8 text-center text-sm text-[#67584B]">
            Choose a resource box to begin.
          </p>
        )}

        <div id="re-selected-resource-box">
          {selectedBox && (
            <div className="mt-10 border-t-2 border-[#C7AF8D] pt-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#98613D]">
                From our library
              </p>

              <h3 className="mt-3 font-serif text-4xl">
                {selectedBox.title}
              </h3>

              <p className="mt-4 max-w-3xl leading-7 text-[#67584B]">
                {selectedBox.description}
              </p>

              <div className="mt-10">
                <h4 className="font-serif text-3xl">
                  Become an artefact explorer
                </h4>

                <p className="mt-2 text-[#67584B]">
                  Four steps. One discovery. Your place in our museum.
                </p>

                <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      number: "01",
                      title: "Open the box",
                      description: "Head to the library. What treasures can you find?",
                      colour: "#E8D9BC",
                      icon: "M3 8 L12 3 L21 8 L12 13 Z M3 8 V17 L12 22 L21 17 V8 M12 13 V22",
                    },
                    {
                      number: "02",
                      title: "Capture it",
                      description: "Choose an interesting object and take a photograph.",
                      colour: "#DCE3D3",
                      icon: "M3 7 H7 L9 4 H15 L17 7 H21 V20 H3 Z M16 13 A4 4 0 1 0 8 13 A4 4 0 1 0 16 13",
                    },
                    {
                      number: "03",
                      title: "Investigate",
                      description: "What is it? How is it used? Why is it important?",
                      colour: "#EAD2BE",
                      icon: "M16 10 A7 7 0 1 0 2 10 A7 7 0 1 0 16 10 M14 15 L22 23",
                    },
                    {
                      number: "04",
                      title: "Become a curator",
                      description: "Share your discovery and the sources you researched.",
                      colour: "#D7DFE3",
                      icon: "M2 8 L12 2 L22 8 Z M4 10 V19 M9 10 V19 M15 10 V19 M20 10 V19 M2 22 H22",
                    },
                  ].map((step) => (
                    <li
                      key={step.number}
                      className="rounded-2xl p-5 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
                      style={{ backgroundColor: step.colour }}
                    >
                      <div className="flex items-center justify-between">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-11 w-11 text-[#634A35]"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d={step.icon} />
                        </svg>

                        <span className="font-serif text-3xl text-[#98613D]">
                          {step.number}
                        </span>
                      </div>

                      <h5 className="mt-5 text-lg font-bold">
                        {step.title}
                      </h5>

                      <p className="mt-2 text-sm leading-6 text-[#493625]">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <h4 className="font-serif text-2xl">
                  Our discoveries
                </h4>

                {!showForm && (
                  <button
                    type="button"
                    disabled={!RE_ARTEFACTS_ENABLED}
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-4 rounded-xl bg-[#98613D] px-6 py-4 text-left text-white shadow-md transition-colors hover:bg-[#79482D] focus-visible:ring-2 focus-visible:ring-[#634A35] disabled:cursor-not-allowed"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-9 w-9 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 8 L12 3 L21 8 L12 13 Z M3 8 V17 L12 22 L21 17 V8 M12 13 V22" />
                      <path d="M16 14 V20 M13 17 H19" />
                    </svg>

                    <span>
                      <span className="block text-lg font-bold">
                        Add an object
                      </span>
                      <span className="block text-xs text-white/90">
                        {RE_ARTEFACTS_ENABLED
                          ? "Photograph · Research · Share"
                          : "Submissions opening soon"}
                      </span>
                    </span>
                  </button>
                )}
              </div>

              {showForm && RE_ARTEFACTS_ENABLED && (
                <div className="mt-6 rounded-xl bg-[#FFFCF6] p-6">
                  <REArtefactSubmissionForm
                    key={selectedBox.id}
                    theme={libraryTheme}
                    selectedReligionId={selectedBox.id}
                    onSubmit={submitREArtefact}
                    onClose={() => setShowForm(false)}
                  />
                </div>
              )}

              <div className="mt-6">
                {loading ? (
                  <p role="status">Loading discoveries...</p>
                ) : error ? (
                  <p role="alert">{error}</p>
                ) : (
                  <REArtefactGallery
                    key={selectedBox.id}
                    artefacts={selectedArtefacts}
                    theme={libraryTheme}
                  />
                )}
              </div>

              {!RE_ARTEFACTS_ENABLED && (
                <p className="mt-4 text-center text-sm text-[#67584B]">
                  Artefact submissions are coming soon.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
