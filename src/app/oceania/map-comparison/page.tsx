"use client";

// Oceania Geography Explorer — guided maps
import { useRef, useState } from "react";
import Link from "next/link";
import { oceaniaGeographyTopics } from "@/data/oceania/geography/mapExplorer";

export default function MapComparisonPage() {
  const [topicIndex, setTopicIndex] = useState(0);
  const [mapIndex, setMapIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [showHint, setShowHint] = useState(false);
  const viewer = useRef<HTMLDivElement>(null);
  const topic = oceaniaGeographyTopics[topicIndex] ?? oceaniaGeographyTopics[0];
  const map = topic.maps[mapIndex] ?? topic.maps[0];

  function resetView() {
    setZoom(100);
    viewer.current?.scrollTo({ top: 0, left: 0 });
  }

  function chooseTopic(index: number) {
    setTopicIndex(index);
    setMapIndex(0);
    setShowHint(false);
    resetView();
  }

  function chooseMap(index: number) {
    setMapIndex(index);
    resetView();
  }

  const buttonClass = "min-h-10 rounded-full border border-[#244c43]/25 bg-white px-4 py-2 text-sm font-bold text-[#173d36] hover:bg-[#d8ede9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17443e] disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <main className="min-h-screen bg-[#f7f1df] px-4 py-6 text-[#173d36] sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/oceania" className="inline-flex min-h-11 items-center rounded-full border border-[#17443e]/25 px-4 py-2 text-sm font-bold hover:bg-white">
          ← Back to Oceania
        </Link>

        <header className="mt-5 rounded-[2rem_3rem_1.8rem_2.5rem] bg-[#16443f] p-6 text-white sm:px-9 sm:py-8">
          <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
            Geography Explorer
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#eff6e9] sm:text-base">
            Read the maps, follow the clues and discover how Oceania's extraordinary landscapes fit together.
          </p>
        </header>

        <nav aria-label="Geography topics" className="mt-5 flex flex-wrap gap-2">
          {oceaniaGeographyTopics.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === topicIndex}
              onClick={() => chooseTopic(index)}
              className={"min-h-11 rounded-full px-4 py-3 text-sm font-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17443e] " + (index === topicIndex
                ? "bg-[#efc575] text-[#173d36] shadow-sm"
                : "border border-[#17443e]/25 bg-white text-[#173d36] hover:bg-[#d8ede9]")}>
              {item.tab}
            </button>
          ))}
        </nav>

        <section className="mt-6" aria-label={topic.title}>
          <div className="mb-5">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{topic.title}</h2>
            <p className="mt-2 max-w-3xl leading-relaxed">{topic.intro}</p>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            <div className="min-w-0 rounded-[2rem_2.5rem_1.8rem_2rem] border border-[#17443e]/15 bg-white p-3 shadow-sm sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black sm:text-xl">{map.name}</h3>
                <a href={map.src} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline underline-offset-4">
                  Open full-size map ↗
                </a>
              </div>

              {topic.maps.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {topic.maps.map((item, index) => (
                    <button type="button" key={item.src} aria-pressed={index === mapIndex} onClick={() => chooseMap(index)}
                      className={buttonClass + (index === mapIndex ? " !bg-[#d8ede9] !border-[#17443e]" : "")}>
                      {item.name}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Map zoom controls">
                <button type="button" className={buttonClass} onClick={() => setZoom(value => Math.max(100, value-25))} disabled={zoom <= 100} aria-label="Zoom out">−</button>
                <output className="min-w-16 text-center text-sm font-bold" aria-live="polite">{zoom}%</output>
                <button type="button" className={buttonClass} onClick={() => setZoom(value => Math.min(300, value+25))} disabled={zoom >= 300} aria-label="Zoom in">+</button>
                <button type="button" className={buttonClass} onClick={resetView}>Fit map</button>
                <span className="text-xs text-[#48615b]">Scroll inside the map when zoomed in.</span>
              </div>

              <div ref={viewer} tabIndex={0} aria-label="Scrollable map image"
                className="mt-3 max-h-[65vh] overflow-auto rounded-xl border border-[#17443e]/15 bg-[#f4f7f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#17443e]">
                <img key={map.src} src={map.src} alt={map.alt}
                  className="mx-auto block h-auto object-contain"
                  style={{ width: `${zoom}%`, maxWidth: "none", maxHeight: zoom === 100 ? "58vh" : undefined }}/>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#46645d]">
                {map.source ? <a href={map.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Map: {map.credit}</a> : map.credit}
                {map.licenseUrl && <> · <a href={map.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{map.license}</a></>}
              </p>
            </div>

            <aside className="space-y-4">
              <div className="rounded-[1.75rem_2rem_1.5rem_2rem] border border-[#17443e]/15 bg-[#d8ede9] p-5">
                <h3 className="text-xl font-black">Look closely</h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">{topic.lookFor}</p>
              </div>
              <div className="rounded-[2rem_1.5rem_2rem_1.75rem] border border-[#a85a31]/15 bg-[#f2d69d] p-5">
                <h3 className="text-xl font-black">Your investigation</h3>
                <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-relaxed sm:text-base">
                  {topic.tasks.map(task => <li key={task}>{task}</li>)}
                </ol>
                <button type="button" aria-expanded={showHint} onClick={() => setShowHint(value => !value)} className={buttonClass + " mt-4"}>
                  {showHint ? "Hide hint" : "Show a hint"}
                </button>
                {showHint && <p className="mt-3 rounded-xl bg-white/85 p-3 text-sm leading-relaxed">{topic.hint}</p>}
              </div>
              <div className="rounded-[1.5rem_2rem_1.75rem_2rem] border border-[#17443e]/15 bg-white p-5">
                <h3 className="text-lg font-black">Did you know?</h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">{topic.fact}</p>
                {topic.learn && <a className="mt-3 inline-block text-sm font-bold underline underline-offset-4" href={topic.learn.url} target="_blank" rel="noopener noreferrer">{topic.learn.label} ↗</a>}
              </div>
              {topic.caseStudy && (
                <article className="overflow-hidden rounded-[2rem_1.5rem_2rem_1.75rem] border border-[#17443e]/15 bg-white">
                  <div className="flex gap-3 p-3">
                    <img src={topic.caseStudy.image} alt={topic.caseStudy.alt} loading="lazy" className="h-24 w-28 shrink-0 rounded-2xl object-cover"/>
                    <div>
                      <h3 className="font-black">{topic.caseStudy.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed">{topic.caseStudy.text}</p>
                      {topic.caseStudy.url && <a href={topic.caseStudy.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-bold underline">{topic.caseStudy.source} ↗</a>}
                    </div>
                  </div>
                </article>
              )}
            </aside>
          </div>

          <section className="mt-8 rounded-3xl bg-[#e3e9ce] p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-black">
              Printable Map Challenge
            </h2>
            <p className="mt-3">
              Study the labelled map of Oceania, then see how many
              countries and surrounding oceans you can identify
              on the blank map.
            </p>
            <a
              href="https://www.twinkl.co.uk/resource/oceania-map-with-and-without-names-activity-sheets-t2-g-643"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-[#17443e] px-6 py-3 font-bold text-white"
            >
              Print a map of Oceania ↗
            </a>
            <p className="mt-3 text-xs">
              Twinkl classroom resource.
            </p>
          </section>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#17443e]/20 pt-5">
            <Link href="/oceania#geography" className={buttonClass}>← Country map and fact files</Link>
            <div className="flex flex-wrap gap-2">
              <button className={buttonClass} type="button" disabled={topicIndex===0} onClick={() => chooseTopic(topicIndex-1)}>Previous topic</button>
              <button className={buttonClass+" !bg-[#17443e] !text-white"} type="button" disabled={topicIndex===oceaniaGeographyTopics.length-1} onClick={() => chooseTopic(topicIndex+1)}>Next topic →</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
