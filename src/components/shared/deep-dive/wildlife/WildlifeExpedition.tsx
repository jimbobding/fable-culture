"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import WildlifeHabitatSelector from "./WildlifeHabitatSelector";
import WildlifeCamera from "./WildlifeCamera";
import WildlifeAlbum from "./WildlifeAlbum";
import WildlifeDiscovery from "./WildlifeDiscovery";
import type {
  WildlifeAnimal,
  WildlifeConfig,
  WildlifePhotograph,
} from "./types";

export default function WildlifeExpedition({
  config,
}: {
  config: WildlifeConfig;
}) {
  const audioContext = useRef<AudioContext | null>(null);

  function activateAudio() {
    try {
      audioContext.current ??= new AudioContext();
      void audioContext.current.resume().catch(console.warn);
    } catch (error) {
      console.warn("Wildlife audio:", error);
    }
  }

  useEffect(() => {
    return () => {
      void audioContext.current?.close();
      audioContext.current = null;
    };
  }, []);

  const [sound, setSound] = useState(true);
  const [habitatId, setHabitatId] = useState(config.habitats[0].id);
  const [photographs, setPhotographs] = useState<WildlifePhotograph[]>([]);
  const [discovery, setDiscovery] = useState<WildlifeAnimal | null>(null);

  const habitat = config.habitats.find(
    (item) => item.id === habitatId
  ) ?? config.habitats[0];

  const capturedIds = photographs.map((photo) => photo.animalId);
  const total = config.habitats.reduce(
    (sum, item) => sum + item.animals.length, 0
  );

  function printCertificate() {
    const page = window.open("", "_blank", "width=900,height=650");
    if (!page) { window.alert("Please allow pop-ups to print your certificate."); return; }
    page.document.title = "Wildlife expedition certificate";
    const doc = page.document;
    const style = doc.createElement("style");
    style.textContent = "body{font:20px Georgia,serif;color:#173e32;text-align:center;margin:30px}main{border:8px double #38735a;padding:45px}h1{font-size:42px}input{font:inherit;text-align:center;border:0;border-bottom:1px solid #333;width:85%;padding:12px}button{margin:20px;padding:12px 24px}@media print{button{display:none}}";
    doc.head.append(style);
    const main = doc.createElement("main");
    function line(tag: string, value: string) {
      const node = doc.createElement(tag);
      node.textContent = value;
      main.append(node);
    }
    line("p", "FABLE CULTURE · WILDLIFE EXPEDITION");
    line("h1", "Certificate of Achievement");
    line("h2", config.title);
    line("p", "Presented to");
    const name = doc.createElement("input");
    name.placeholder = "Write your name";
    name.setAttribute("aria-label", "Name for certificate");
    main.append(name);
    line("p", `For photographing all ${total} animals across ${config.habitats.length} habitats and completing the wildlife expedition.`);
    line("p", new Date().toLocaleDateString("en-GB"));
    doc.body.append(main);
    const button = doc.createElement("button");
    button.textContent = "Print certificate";
    button.onclick = () => page.print();
    doc.body.append(button);
  }

  function capture(animal: WildlifeAnimal) {
    setPhotographs((current) => {
      if (current.some((photo) => photo.animalId === animal.id)) {
        return current;
      }

      return [...current, {
        animalId: animal.id,
        habitatId: habitat.id,
        capturedAt: Date.now(),
      }];
    });

    setDiscovery(animal);
  }

  return (
    <main className="min-h-screen"
      style={{
        backgroundColor: config.theme.background,
        color: config.theme.text,
      }}>
      <header className="border-b border-white/10 px-5 py-8 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <nav className="flex flex-wrap items-center
            justify-between gap-4 text-sm font-bold">
            <Link href={config.regionHref}>
              ← {config.regionName}
            </Link>
            <a href="#wildlife-album" className="text-amber-400">
              📷 Album: {capturedIds.length} / {total}
            </a>
          </nav>

          <p className="mt-12 text-xs font-black uppercase
            tracking-[0.3em] text-amber-400">
            Fable Culture · Wildlife expedition
          </p>

          <h1 className="mt-4 text-5xl font-black leading-none
            sm:text-7xl lg:text-8xl">
            {config.title}
          </h1>

          <p className="mt-3 text-2xl font-bold text-amber-400">
            {config.subtitle}
          </p>

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            {config.intro}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-10">
        <WildlifeHabitatSelector
          habitats={config.habitats}
          selectedId={habitat.id}
          capturedIds={capturedIds}
          onSelect={(id) => {
            activateAudio();
            setHabitatId(id);
            setDiscovery(null);
          }}
        />

        <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
          <WildlifeCamera
            key={habitat.id}
            habitat={habitat}
            capturedIds={capturedIds}
            onCapture={capture}
            audioContext={audioContext}
            activateAudio={activateAudio}
            sound={sound}
            setSound={setSound}
          />

          {discovery ? (
            <WildlifeDiscovery
              animal={discovery}
              onClose={() => setDiscovery(null)}
            />
          ) : (
            <aside className="rounded-3xl border border-white/10 p-6"
              style={{ backgroundColor: config.theme.surface }}>
              <p className="text-xs font-black uppercase
                tracking-widest text-amber-400">
                Field guide
              </p>
              <h2 className="mt-3 text-3xl font-black">{habitat.name}</h2>
              <p className="mt-2 font-bold text-slate-400">
                {habitat.location}
              </p>
              <p className="mt-4 leading-7">{habitat.description}</p>

              <h3 className="mt-7 text-xl font-black">Your mission</h3>
              <ol className="mt-3 list-decimal space-y-3 pl-5
                text-slate-300">
                <li>Search for clues during both day and night.</li>
                <li>Zoom in to focus your camera.</li>
                <li>Take a photograph.</li>
                <li>Discover the animal and its amazing facts.</li>
              </ol>

              <p className="mt-6 text-sm text-slate-400">
                Explore at your own pace. There is no time limit.
                Your album lasts for this visit.
              </p>
            </aside>
          )}
        </div>

        <WildlifeAlbum
          habitats={config.habitats}
          capturedIds={capturedIds}
          onCertificate={printCertificate}
          onInspect={(animal) => {
            setDiscovery(animal);
            window.scrollTo({ top: 0, behavior: "auto" });
          }}
        />
      </div>
    </main>
  );
}
