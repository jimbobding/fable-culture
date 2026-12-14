"use client";

import { useEffect, useRef, useState } from "react";
import type { WildlifeAnimal, WildlifeHabitat } from "./types";

type Props = {
  habitat: WildlifeHabitat;
  capturedIds: string[];
  onCapture: (animal: WildlifeAnimal) => void;
  audioContext: { current: AudioContext | null };
  activateAudio: () => void;
  sound: boolean;
  setSound: (value: boolean) => void;
};

export default function WildlifeCamera({
  habitat,
  capturedIds,
  onCapture,
  audioContext,
  activateAudio,
  sound,
  setSound,
}: Props) {
  const [zoom, setZoom] = useState(1);
  const [night, setNight] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showClues, setShowClues] = useState(false);
  const [flash, setFlash] = useState(0);
  const visibleAnimals = habitat.animals.filter(
    (animal) =>
      !animal.activeAt ||
      animal.activeAt === "both" ||
      animal.activeAt === (night ? "night" : "day")
  );
  function changeTime(value: boolean) {
    setNight(value);
    setSelectedId(null);
    setZoom(1);
  }
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = visibleAnimals.find(
    (animal) => animal.id === selectedId
  );

  const captured = selected
    ? capturedIds.includes(selected.id)
    : false;

  const sceneRef = useRef<HTMLDivElement>(null);
  const soundAnimal = visibleAnimals.find(animal => animal.sprite && animal.encounterSound);
  const soundAnimalId = soundAnimal?.id;
  const soundPath = soundAnimal?.encounterSound;
  const sharkRef = useRef<HTMLButtonElement>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const [sharkVisible, setSharkVisible] = useState(false);

  function stopSound() {
    const source = sourceRef.current;
    if (source) {
      source.stop();
      source.disconnect();
      sourceRef.current = null;
    }
  }

  useEffect(() => {
    const scene = sceneRef.current;
    const shark = sharkRef.current;
    if (!scene || !shark) { setSharkVisible(false); return; }
    const observer = new IntersectionObserver(([entry]) => {
      setSharkVisible(entry.isIntersecting && entry.intersectionRatio > 0);
    }, { root: scene, threshold: [0, 0.01] });
    observer.observe(shark);
    return () => observer.disconnect();
  }, [habitat.id, night, soundAnimalId]);


  const sharkCaptured = !!soundAnimalId && capturedIds.includes(soundAnimalId);

  useEffect(() => {
    const context = audioContext.current;
    if (!context || !soundPath || !sound || !sharkVisible || paused ||
        selectedId === soundAnimalId || sharkCaptured) {
      stopSound();
      return;
    }

    let cancelled = false;

    async function playSound() {
      try {
        const response = await fetch(
          soundPath!
        );
        if (!response.ok) throw new Error("Audio file unavailable");
        const data = await response.arrayBuffer();
        const buffer = await context!.decodeAudioData(data);
        if (cancelled) return;

        stopSound();
        const source = context!.createBufferSource();
        const gain = context!.createGain();
        gain.gain.value = 0.8;
        source.buffer = buffer;
        source.loop = true;
        source.connect(gain);
        gain.connect(context!.destination);
        sourceRef.current = source;
        source.start();
      } catch (error) {
        if (!cancelled) console.warn("Wildlife audio:", error);
      }
    }

    void playSound();

    return () => {
      cancelled = true;
      stopSound();
    };
  }, [audioContext, sound, sharkVisible, paused, selectedId, sharkCaptured, soundAnimalId, soundPath]);

  function selectAnimal(animal: WildlifeAnimal) {
    if (animal.id === soundAnimalId) stopSound();
    setSelectedId(animal.id);
  }

  function capture() {
    if (!selected || captured || zoom < 2) return;
    setFlash((value) => value + 1);
    onCapture(selected);
  }

  return (
    <section className="overflow-hidden rounded-3xl border-4
      border-slate-700 bg-slate-950 shadow-2xl">
      <div className="flex items-center justify-between gap-3 p-4">
        <div>
          <p className="text-xs font-black uppercase tracking-widest
            text-amber-400">Expedition camera</p>
          <h2 className="text-xl font-black">{habitat.name}</h2>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-2
          text-xs font-bold">{zoom}x ZOOM</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-4 pb-4">
        <button type="button" aria-pressed={!night} onClick={() => changeTime(false)}
          className={`rounded-full px-4 py-2 font-bold ${!night ? "bg-amber-400 text-black" : "bg-white/10"}`}>☀ Day</button>
        <button type="button" aria-pressed={night} onClick={() => changeTime(true)}
          className={`rounded-full px-4 py-2 font-bold ${night ? "bg-amber-400 text-black" : "bg-white/10"}`}>☾ Night</button>
        <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}
          className="rounded-full bg-white/15 px-4 py-2 font-bold">
          {paused ? "Resume movement" : "Pause movement"}
        </button>
        <button type="button" aria-pressed={sound} onClick={() => { if (sound) stopSound(); else activateAudio(); setSound(!sound); }}
          className="rounded-full bg-white/15 px-4 py-2 font-bold">
          {sound ? "Sound on" : "Sound off"}
        </button>
        <button type="button" aria-pressed={showClues} onClick={() => setShowClues(value => !value)} className="rounded-full bg-white/15 px-4 py-2 font-bold">{showClues ? "Hide extra clues" : "Show extra clues"}</button>
        <span aria-live="polite" className="text-xs text-slate-300">{visibleAnimals.length} wildlife encounters</span>
      </div>
      <style>{`@keyframes wildlife-swim { 0% { left: calc(100% + 50px + 15%); } 100% { left: calc(-50px - 15%); } } @keyframes wildlife-bob { 0%, 100% { transform: translateY(-4px); } 50% { transform: translateY(4px); } } .wildlife-swim:focus-visible { animation: none !important; } @keyframes wildlife-drift { 0%, 100% { transform: translate(calc(-50% - 12px), -50%); } 50% { transform: translate(calc(-50% + 12px), -50%); } } @keyframes wildlife-flash { from { opacity: .8; } to { opacity: 0; } } @media (prefers-reduced-motion: reduce) { .wildlife-swim, .wildlife-bob, .wildlife-drift, .wildlife-flash { animation: none !important; } }`}</style>
      <div ref={sceneRef} className="relative aspect-[4/3] overflow-hidden
        bg-slate-800 sm:aspect-video">
        <img src={habitat.image} alt={habitat.description}
          className="absolute inset-0 h-full w-full object-cover" />

        <div className={`pointer-events-none absolute inset-0 ${night ? "bg-indigo-950/65" : "bg-black/15"}`} />

        {visibleAnimals.map((animal) => {
          const active = selectedId === animal.id;
          const found = capturedIds.includes(animal.id);
          const hidden = animal.concealed && !showClues && !active && !found;

          if (animal.sprite) {
            const stopped = paused || active;
            return (
              <button key={animal.id} ref={animal.id === soundAnimalId ? sharkRef : undefined} type="button"
                aria-label={found ? animal.name : "Investigate moving wildlife"}
                aria-pressed={active} onClick={() => selectAnimal(animal)}
                className={`absolute z-10 w-[24%] min-w-16 -translate-x-1/2 -translate-y-1/2 rounded-lg focus-visible:outline-4 focus-visible:outline-white ${active ? "ring-2 ring-amber-400" : ""} ${animal.motion === "swim" ? "wildlife-swim" : ""}`}
                style={{ left: `${animal.position.x}%`, top: `${animal.position.y}%`, animation: animal.motion === "swim" ? "wildlife-swim 18s linear infinite" : undefined, animationPlayState: stopped ? "paused" : "running" }}>
                <img src={animal.sprite} alt="" draggable={false}
                  className="wildlife-bob w-full drop-shadow-lg"
                  style={{ animation: animal.motion === "swim" ? "wildlife-bob 3s ease-in-out infinite" : undefined, animationPlayState: stopped ? "paused" : "running" }} />
                {found && <span className="absolute right-0 top-0 rounded-full bg-emerald-700 px-2 text-white">✓</span>}
              </button>
            );
          }

          return (
            <button
              key={animal.id}
              type="button"
              aria-label={found ? animal.name : "Investigate wildlife clue"}
              aria-pressed={active}
              onClick={() => selectAnimal(animal)}
              style={{
                left: `${animal.position.x}%`,
                top: `${animal.position.y}%`,
                animation: !paused && !active && !found && animal.motion === "drift" ? "wildlife-drift 4s ease-in-out infinite" : undefined,
              }}
              className={`absolute ${animal.motion === "drift" ? "wildlife-drift" : ""} flex h-12 w-12 -translate-x-1/2
                -translate-y-1/2 items-center justify-center rounded-full
                border-2 text-xl shadow-lg transition
                focus-visible:outline-4 focus-visible:outline-white
                ${active
                  ? "border-amber-300 bg-amber-400 text-black"
                  : hidden ? "border-white/30 bg-black/20 text-white/70" : "border-white/60 bg-black/40 text-white"}`}
            >
              <span>
                {found ? "✓" : hidden ? "·" : animal.rarity === "rare" ? "✧" : "?"}
              </span>
            </button>
          );
        })}

        {selected && zoom >= 2 && (
          <div className="pointer-events-none absolute z-20 inset-[15%]
            overflow-hidden rounded-xl border-2 border-white/80
            bg-black shadow-2xl">
            <img src={selected.image} alt={selected.imageAlt}
              className="h-full w-full object-contain"
              style={{ transform: `scale(${zoom === 3 ? 1.2 : 1})` }} />
            <span className="absolute bottom-3 left-3 rounded
              bg-black/75 px-3 py-2 text-xs font-bold text-white">
              {captured ? selected.name : "Wildlife in focus"}
            </span>
          </div>
        )}

        <div aria-hidden="true"
          className="pointer-events-none absolute inset-[7%]
            rounded-lg border border-white/50" />

        {flash > 0 && <div key={flash} aria-hidden="true" className="wildlife-flash pointer-events-none absolute z-30 inset-0 bg-white opacity-0" style={{ animation: "wildlife-flash 350ms ease-out" }} />}
        <span className="absolute left-4 top-4 rounded bg-black/70
          px-3 py-2 text-xs font-black tracking-widest">
          SIMULATED VIEW
        </span>
      </div>

      <div className="p-5">
        <p aria-live="polite" className="min-h-12 text-center
          text-sm text-slate-300">
          {!selected
            ? "Select an animal or clue, or switch between day and night."
            : captured
              ? "You have already photographed this animal."
              : zoom < 2
                ? "Wildlife spotted! Zoom in to focus your camera."
                : "Your camera is focused. Take your photograph!"}
        </p>

        <div className="mt-3 flex items-center justify-center gap-6">
          <button type="button" aria-label="Zoom out"
            disabled={zoom === 1}
            onClick={() => setZoom((value) => Math.max(1, value - 1))}
            className="h-12 w-12 rounded-full bg-white/10 text-2xl
              disabled:opacity-30">
            −
          </button>

          <button type="button" aria-label="Take photograph"
            disabled={!selected || captured || zoom < 2}
            onClick={capture}
            className="flex h-20 w-20 items-center justify-center
              rounded-full border-4 border-white bg-amber-400
              text-3xl text-black transition hover:scale-105
              disabled:opacity-30">
            📷
          </button>

          <button type="button" aria-label="Zoom in"
            disabled={zoom === 3}
            onClick={() => setZoom((value) => Math.min(3, value + 1))}
            className="h-12 w-12 rounded-full bg-white/10 text-2xl
              disabled:opacity-30">
            +
          </button>
        </div>
      </div>
    </section>
  );
}
