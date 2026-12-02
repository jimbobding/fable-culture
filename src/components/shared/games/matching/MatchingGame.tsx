"use client";

import { useState } from "react";

export type MatchingItem = {
  id: string;
  name: string;
  image: string;
};

type Props = {
  title: string;
  items: MatchingItem[];
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export default function MatchingGame({ title, items }: Props) {
  const [round, setRound] = useState<{
    flags: MatchingItem[];
    targets: MatchingItem[];
  } | null>(null);

  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  function startGame(count: number) {
    const chosen = shuffle(items).slice(0, count);

    setRound({
      flags: shuffle(chosen),
      targets: shuffle(chosen),
    });

    setMatchedIds([]);
    setSelectedId(null);
    setFeedback("");
  }

  function matchItem(itemId: string, targetId: string) {
    if (!round) return;

    if (!round.flags.some((item) => item.id === itemId)) return;
    if (!round.targets.some((item) => item.id === targetId)) return;
    if (matchedIds.includes(itemId)) return;
    if (matchedIds.includes(targetId)) return;

    if (itemId === targetId) {
      setMatchedIds((previous) =>
        previous.includes(itemId) ? previous : [...previous, itemId],
      );

      setSelectedId(null);
      setFeedback("Correct! Brilliant work!");
    } else {
      setFeedback("Not quite. Have another go!");
    }
  }

  const completed = round !== null && matchedIds.length === round.flags.length;

  return (
    <section className="mx-auto max-w-5xl rounded-3xl border border-[#bba47a] bg-[#fff9eb] p-5 text-[#203d3b] shadow-xl sm:p-10">
      <h2 className="text-center font-serif text-4xl sm:text-5xl">{title}</h2>

      <p className="mx-auto mt-4 max-w-xl text-center">
        Drag each image to its matching name, or select an image and then select
        its matching name.
      </p>

      {/* DIFFICULTY SELECTION */}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {[
          { label: "Easy", count: 3 },
          { label: "Medium", count: 5 },
          { label: "Hard", count: 8 },
        ].map((level) => (
          <button
            key={level.label}
            type="button"
            disabled={items.length < level.count}
            onClick={() => startGame(level.count)}
            className="rounded-xl bg-[#203d3b] px-6 py-3 font-bold text-white transition hover:bg-[#355b50] disabled:opacity-40"
          >
            {level.label} · {level.count}
          </button>
        ))}
      </div>

      {!round ? (
        <p className="mt-10 text-center font-bold">
          Choose your difficulty to begin!
        </p>
      ) : (
        <>
          {/* PROGRESS */}

          <div className="mt-8 text-center">
            <p className="font-bold">
              Matched: {matchedIds.length} / {round.flags.length}
            </p>

            <progress
              aria-label="Matching progress"
              value={matchedIds.length}
              max={round.flags.length}
              className="mt-3 h-4 w-full max-w-md accent-[#355b50]"
            />
          </div>

          {/* GAME BOARD */}

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-8">
            {/* DRAGGABLE IMAGES */}

            <div className="space-y-4">
              <h3 className="text-center text-lg font-black uppercase">
                Images
              </h3>

              {round.flags.map((item, index) => {
                const matched = matchedIds.includes(item.id);
                const selected = selectedId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={matched}
                    draggable={!matched}
                    aria-label={`Select image ${index + 1}`}
                    aria-pressed={selected}
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", item.id);

                      event.dataTransfer.effectAllowed = "move";
                      setSelectedId(item.id);
                    }}
                    onClick={() => setSelectedId(selected ? null : item.id)}
                    className={`flex h-28 w-full items-center justify-center rounded-xl border-2 p-3 transition sm:h-36 ${
                      matched
                        ? "border-transparent bg-transparent"
                        : selected
                          ? "cursor-grab border-[#b68b53] bg-[#f4e8d1] ring-4 ring-[#d6b36b]"
                          : "cursor-grab border-[#bba47a] bg-white hover:shadow-lg"
                    }`}
                  >
                    {matched ? (
                      <span className="text-2xl text-green-700">✓</span>
                    ) : (
                      <img
                        src={item.image}
                        alt=""
                        draggable={false}
                        className="pointer-events-none max-h-full max-w-full select-none object-contain"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* MATCHING TARGETS */}

            <div className="space-y-4">
              <h3 className="text-center text-lg font-black uppercase">
                Names
              </h3>

              {round.targets.map((target) => {
                const matched = matchedIds.includes(target.id);

                return (
                  <button
                    key={target.id}
                    type="button"
                    disabled={matched}
                    onDragOver={(event) => {
                      if (!matched) {
                        event.preventDefault();
                        event.dataTransfer.dropEffect = "move";
                      }
                    }}
                    onDrop={(event) => {
                      event.preventDefault();

                      matchItem(
                        event.dataTransfer.getData("text/plain"),
                        target.id,
                      );
                    }}
                    onClick={() => {
                      if (selectedId) {
                        matchItem(selectedId, target.id);
                      }
                    }}
                    className={`flex h-28 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 p-2 text-center transition sm:h-36 ${
                      matched
                        ? "border-green-600 bg-green-50"
                        : "border-dashed border-[#bba47a] bg-[#f4e8d1] hover:border-[#203d3b]"
                    }`}
                  >
                    {matched && (
                      <img
                        src={target.image}
                        alt=""
                        draggable={false}
                        className="h-12 max-w-full object-contain sm:h-20"
                      />
                    )}

                    <span className="text-sm font-bold sm:text-lg">
                      {target.name}
                    </span>

                    {!matched && (
                      <span className="text-xs">Drop image here</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FEEDBACK */}

          <p
            role="status"
            className="mt-6 min-h-8 text-center text-lg font-bold"
          >
            {feedback}
          </p>

          {/* COMPLETION */}

          {completed && (
            <div className="mt-6 rounded-2xl border-2 border-[#b68b53] bg-[#f4e8d1] p-8 text-center">
              <span className="text-5xl">🏆</span>

              <h3 className="mt-4 font-serif text-3xl">Fantastic work!</h3>

              <p className="mt-3">You matched every image correctly!</p>

              <button
                type="button"
                onClick={() => startGame(round.flags.length)}
                className="mt-6 rounded-xl bg-[#203d3b] px-6 py-3 font-bold text-white"
              >
                Play again
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
