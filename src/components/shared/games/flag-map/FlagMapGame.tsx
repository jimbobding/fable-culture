"use client";

import { useState, useRef, useLayoutEffect } from "react";

type Flag = {
  id: string;
  name: string;
  image: string;
};

type MapArea = {
  name: string;
  slug: string;
  shape: string;
  coords: number[];
  showLabel?: boolean;
};

type MapView = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type Props = {
  views?: MapView[];
  title: string;
  mapImage: string;
  mapWidth: number;
  mapHeight: number;
  areas: MapArea[];
  flags: Flag[];
  aliases?: Record<string, string>;
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getAreaCentre(area: MapArea) {
  if (area.shape === "circle") {
    return {
      x: area.coords[0],
      y: area.coords[1],
    };
  }

  const xs = area.coords.filter((_, i) => i % 2 === 0);
  const ys = area.coords.filter((_, i) => i % 2 !== 0);

  return {
    x: (Math.min(...xs) + Math.max(...xs)) / 2,
    y: (Math.min(...ys) + Math.max(...ys)) / 2,
  };
}

export default function FlagMapGame({
  title,
  mapImage,
  mapWidth,
  mapHeight,
  areas,
  flags,
  aliases = {},
  views = [],
}: Props) {
  const [round, setRound] = useState<Flag[]>([]);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [zoom, setZoom] = useState(1);
  const [viewId, setViewId] = useState("full");

  const mapViews: MapView[] = [
    {
      id: "full",
      label: "Full map",
      x: 0,
      y: 0,
      width: mapWidth,
      height: mapHeight,
    },
    ...views,
  ];

  const mapViewportRef = useRef<HTMLDivElement>(null);

  const pendingCentre = useRef<{
    x: number;
    y: number;
  } | null>(null);

  useLayoutEffect(() => {
    const viewport = mapViewportRef.current;
    const centre = pendingCentre.current;

    if (!viewport || !centre) return;

    viewport.scrollLeft =
      (centre.x / mapWidth) * viewport.scrollWidth -
      viewport.clientWidth / 2;

    viewport.scrollTop =
      (centre.y / mapHeight) * viewport.scrollHeight -
      viewport.clientHeight / 2;

    pendingCentre.current = null;
  });

  function navigateToView(view: MapView) {
    pendingCentre.current = {
      x: view.x + view.width / 2,
      y: view.y + view.height / 2,
    };

    setViewId(view.id);
    setZoom(
      Math.max(
        1,
        Math.min(
          5,
          Math.min(
            mapWidth / view.width,
            mapHeight / view.height
          )
        )
      )
    );

    setHoveredArea(null);

    // Also recenter when the same view is selected again.
    const viewport = mapViewportRef.current;

    if (viewport) {
      viewport.scrollLeft =
        (pendingCentre.current.x / mapWidth) *
          viewport.scrollWidth -
        viewport.clientWidth / 2;

      viewport.scrollTop =
        (pendingCentre.current.y / mapHeight) *
          viewport.scrollHeight -
        viewport.clientHeight / 2;
    }
  }

  function changeZoom(nextZoom: number) {
    const viewport = mapViewportRef.current;

    if (viewport) {
      pendingCentre.current = {
        x:
          ((viewport.scrollLeft + viewport.clientWidth / 2) /
            viewport.scrollWidth) * mapWidth,
        y:
          ((viewport.scrollTop + viewport.clientHeight / 2) /
            viewport.scrollHeight) * mapHeight,
      };
    }

    setZoom(Math.max(1, Math.min(5, nextZoom)));
  }

  function getMapSlug(flagId: string) {
    return aliases[flagId] ?? flagId;
  }

  const availableFlags = flags.filter((flag) =>
    areas.some((area) => area.slug === getMapSlug(flag.id)),
  );

  const complete = round.length > 0 && placedIds.length === round.length;

  function startGame(count: number) {
    pendingCentre.current = {
      x: mapWidth / 2,
      y: mapHeight / 2,
    };
    setZoom(1);
    setViewId("full");
    setRound(shuffle(availableFlags).slice(0, count));
    setPlacedIds([]);
    setSelectedId(null);
    setHoveredArea(null);
    setFeedback("Choose a flag and find its home!");
  }

  function placeFlag(flagId: string, areaSlug: string) {
    const flag = round.find((item) => item.id === flagId);

    if (!flag || placedIds.includes(flagId)) return;

    setHoveredArea(null);

    if (getMapSlug(flagId) === areaSlug) {
      setPlacedIds((previous) =>
        previous.includes(flagId) ? previous : [...previous, flagId],
      );

      setSelectedId(null);
      setFeedback(`Correct! That's ${flag.name}!`);
    } else {
      setFeedback("Not quite! Have another go.");
    }
  }

  return (
    <section className="mx-auto max-w-7xl rounded-3xl border border-[#bba47a] bg-[#fff9eb] p-5 text-[#203d3b] shadow-xl sm:p-10">
      <h2 className="text-center font-serif text-4xl sm:text-5xl">{title}</h2>

      <p className="mx-auto mt-4 max-w-2xl text-center">
        Drag each flag onto its correct location on the map. You can also select
        a flag and then select a location.
      </p>

      {/* DIFFICULTY */}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {[
          { label: "Easy", count: 3 },
          { label: "Medium", count: 5 },
          { label: "Hard", count: 8 },
          { label: "All flags", count: availableFlags.length },
        ].map((level) => (
          <button
            key={level.label}
            type="button"
            disabled={level.count === 0 || level.count > availableFlags.length}
            onClick={() => startGame(level.count)}
            className="rounded-xl bg-[#203d3b] px-6 py-3 font-bold text-white transition hover:bg-[#355b50] disabled:opacity-40"
          >
            {level.label} · {level.count}
          </button>
        ))}
      </div>

      {round.length === 0 ? (
        <p className="mt-10 text-center font-bold">
          Choose your challenge to begin!
        </p>
      ) : (
        <>
          {/* PROGRESS */}

          <div className="mt-8 text-center">
            <p className="text-xl font-bold">
              Flags placed: {placedIds.length} / {round.length}
            </p>

            <progress
              aria-label="Flags placed"
              value={placedIds.length}
              max={round.length}
              className="mt-3 h-4 w-full max-w-md accent-[#355b50]"
            />
          </div>
          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">

          {/* FLAG TRAY */}

          <div className="rounded-2xl border border-[#bba47a] bg-[#f4e8d1] flex min-h-0 flex-col p-3 lg:relative">
            <h3 className="text-center text-lg font-bold">Your flags</h3>

            <div className="mt-4 grid max-h-[280px] grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6 lg:absolute lg:inset-x-3 lg:bottom-3 lg:top-12 lg:mt-0 lg:max-h-none lg:grid-cols-2 lg:content-start">
              {round.filter((flag) => !placedIds.includes(flag.id)).map((flag) => {
                const placed = placedIds.includes(flag.id);
                const selected = selectedId === flag.id;

                return (
                  <button
                    key={flag.id}
                    type="button"
                    draggable={!placed}
                    disabled={placed}
                    aria-label={`Flag ${round.indexOf(flag) + 1}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedId(selected ? null : flag.id)}
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", flag.id);
                      event.dataTransfer.effectAllowed = "move";
                      setSelectedId(flag.id);
                    }}
                    onDragEnd={() => setHoveredArea(null)}
                    className={`relative rounded-xl border-2 bg-white p-2 transition ${
                      placed
                        ? "opacity-30"
                        : selected
                          ? "border-[#355b50] ring-4 ring-[#355b50]/30"
                          : "cursor-grab border-[#bba47a]"
                    }`}
                  >
                    <img
                      src={flag.image}
                      alt={`Flag ${round.indexOf(flag) + 1}`}
                      draggable={false}
                      className="pointer-events-none h-10 w-full object-contain sm:h-12"
                    />

                    {placed && (
                      <span className="absolute inset-0 flex items-center justify-center text-3xl font-black text-green-700">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* INTERACTIVE MAP */}

          <div className="min-w-0 overflow-hidden rounded-2xl border-2 border-[#bba47a]">
            {views.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 border-b border-[#bba47a] bg-[#f4e8d1] p-3">
                {mapViews.map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={viewId === view.id}
                    onClick={() => navigateToView(view)}
                    className={`rounded-lg border px-3 py-2 text-sm font-bold ${
                      viewId === view.id
                        ? "border-[#203d3b] bg-[#203d3b] text-white"
                        : "border-[#bba47a] bg-white"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-3 bg-[#f4e8d1] p-3">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= 1}
                onClick={() => changeZoom(zoom - 0.5)}
                className="rounded-lg bg-[#203d3b] px-4 py-2 font-bold text-white disabled:opacity-40"
              >
                −
              </button>

              <button
                type="button"
                onClick={() => navigateToView(mapViews[0])}
                className="rounded-lg border border-[#bba47a] px-4 py-2 font-bold"
              >
                {Math.round(zoom * 100)}% · Reset
              </button>

              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= 5}
                onClick={() => changeZoom(zoom + 0.5)}
                className="rounded-lg bg-[#203d3b] px-4 py-2 font-bold text-white disabled:opacity-40"
              >
                +
              </button>
            </div>

            <div
              role="status"
              className="flex min-h-14 items-center justify-center border-b border-[#bba47a] bg-[#203d3b] px-4 py-3 text-center text-lg font-bold text-white"
            >
              {hoveredArea
                ? flags.find((flag) => getMapSlug(flag.id) === hoveredArea)?.name
                  ?? areas.find((area) => area.slug === hoveredArea)?.name
                : "Hover over or tap a location to reveal its name"}
            </div>

            <div
              ref={mapViewportRef}
              className="overflow-auto overscroll-contain"
              style={{ aspectRatio: mapWidth / mapHeight }}
            >
              <div style={{ width: `${zoom * 100}%` }}>
                <svg
                  viewBox={`0 0 ${mapWidth} ${mapHeight}`}
                  className="block h-auto w-full"
                  role="group"
                  aria-label="Flag placement map"
                >
                  <image
                    href={mapImage}
                    x={0}
                    y={0}
                    width={mapWidth}
                    height={mapHeight}
                    pointerEvents="none"
                  />

              {areas.map((area, index) => {
                const isHovered = hoveredArea === area.slug;

                const isPlaced = placedIds.some(
                  (id) => getMapSlug(id) === area.slug,
                );

                const common = {
                  fill: isPlaced
                    ? "#4ade80"
                    : isHovered
                      ? "#f5c57e"
                      : "#ffffff",
                  fillOpacity: isPlaced ? 0.35 : isHovered ? 0.65 : 0.12,
                  stroke: isPlaced ? "#15803d" : "#203d3b",
                  strokeWidth: isHovered ? 3 : 1.5,
                   vectorEffect: "non-scaling-stroke" as const,
                  strokeDasharray: isPlaced ? undefined : "6 4",
                  className: "cursor-pointer transition-all",
                };

                return (
                  <g
                    key={`${area.slug}-${index}`}
                    role="button"
                    tabIndex={isPlaced ? -1 : 0}
                    aria-label={`Place flag on ${area.name}`}
                    aria-disabled={isPlaced}
                    onMouseEnter={() => setHoveredArea(area.slug)}
                    onMouseLeave={() => setHoveredArea(null)}
                    onFocus={() => setHoveredArea(area.slug)}
                    onBlur={() => setHoveredArea(null)}
                    onDragOver={(event) => {
                      event.preventDefault();
                      event.dataTransfer.dropEffect = "move";
                      setHoveredArea(area.slug);
                    }}
                    onDragLeave={() => setHoveredArea(null)}
                    onDrop={(event) => {
                      event.preventDefault();

                      placeFlag(
                        event.dataTransfer.getData("text/plain"),
                        area.slug,
                      );
                    }}
                    onClick={() => {
                      if (selectedId) {
                        placeFlag(selectedId, area.slug);
                      }
                      setHoveredArea(area.slug);
                    }}
                    onKeyDown={(event) => {
                      if (
                        selectedId &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        placeFlag(selectedId, area.slug);
                      }
                    }}
                  >
                    {area.shape === "circle" ? (
                      <circle
                        cx={area.coords[0]}
                        cy={area.coords[1]}
                        r={area.coords[2]}
                        {...common}
                      />
                    ) : (
                      <polygon
                        points={area.coords
                          .reduce<string[]>((result, value, i) => {
                            if (i % 2 === 0) {
                              result.push(`${value},${area.coords[i + 1]}`);
                            }

                            return result;
                          }, [])
                          .join(" ")}
                        {...common}
                      />
                    )}
                  </g>
                );
              })}

              {/* ADDITIONAL MAP LABELS */}
              {areas.filter((area) => area.showLabel).map((area) => {
                const centre = getAreaCentre(area);

                return (
                  <text
                    key={`label-${area.slug}`}
                    x={centre.x + area.coords[2] + 5}
                    y={centre.y}
                    fontSize={12}
                    fill="#333333"
                    dominantBaseline="middle"
                    pointerEvents="none"
                  >
                    {area.name.toUpperCase()}
                  </text>
                );
              })}

              {/* SUCCESSFULLY PLACED FLAGS */}

              {round
                .filter((flag) => placedIds.includes(flag.id))
                .map((flag) => {
                  const matchingAreas = areas
                    .filter((area) => area.slug === getMapSlug(flag.id))
                    .sort((a, b) => b.coords.length - a.coords.length);

                  const area = matchingAreas[0];

                  if (!area) return null;

                  const centre = getAreaCentre(area);

                  const markerWidth =
                    area.shape === "circle"
                      ? Math.min(68, area.coords[2] * 1.6)
                      : 68;

                  const markerHeight = markerWidth * 0.7;
                  const padding = markerWidth * 0.06;

                  return (
                    <g key={flag.id} pointerEvents="none">
                      <rect
                        x={centre.x - markerWidth / 2}
                        y={centre.y - markerHeight / 2}
                        width={markerWidth}
                        height={markerHeight}
                        rx={markerWidth * 0.07}
                        fill="white"
                        stroke="#15803d"
                        strokeWidth={Math.min(3, markerWidth * 0.05)}
                      />

                      <image
                        href={flag.image}
                        x={centre.x - markerWidth / 2 + padding}
                        y={centre.y - markerHeight / 2 + padding}
                        width={markerWidth - padding * 2}
                        height={markerHeight - padding * 2}
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </g>
                  );
                })}
            </svg>
              </div>
            </div>
          </div>
          </div>

          {/* FEEDBACK */}

          <div
            role="status"
            className="mt-6 min-h-8 text-center text-xl font-bold"
          >
            {feedback}
          </div>

          {/* COMPLETION */}

          {complete && (
            <div className="mt-8 rounded-2xl border-2 border-[#bba47a] bg-[#f4e8d1] p-8 text-center">
              <span className="text-6xl">🏆</span>

              <h3 className="mt-4 font-serif text-4xl">Challenge complete!</h3>

              <p className="mt-4 text-xl">
                You successfully placed all {round.length} flags!
              </p>

              <button
                type="button"
                onClick={() => startGame(round.length)}
                className="mt-6 rounded-xl bg-[#203d3b] px-8 py-3 font-bold text-white"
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
