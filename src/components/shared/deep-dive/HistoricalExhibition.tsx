import type { DeepDiveConfig } from "@/components/shared/deep-dive/types";
import Link from "next/link";

export default function HistoricalExhibition({ config, images }: { config: DeepDiveConfig; images: Record<string, { src: string; alt: string; credit?: string; source?: string }> }) {
  const { theme } = config;
  const dates = config.sections.filter(s => s.type === "big-date");
  return <main style={{background: theme.background, color: theme.text}}>
    <header className="relative overflow-hidden px-6 py-16 md:py-24" style={{background:theme.dark,color:theme.surface}}>
      <div className="mx-auto max-w-6xl">
        <Link href={config.regionHref} className="underline">← Back to {config.regionName}</Link>
        <p className="mt-12 text-sm font-bold uppercase tracking-widest" style={{color:theme.accent}}>{config.heroEyebrow}</p>
        <h1 className="mt-4 max-w-5xl text-5xl font-black tracking-tight md:text-8xl">{config.title}</h1>
        <p className="mt-5 text-2xl font-bold" style={{color:theme.accent}}>{config.titleAccent}</p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{config.strapline}</p>
        {images.hero && <img src={images.hero.src} alt={images.hero.alt} className="mt-8 max-h-[420px] w-full rounded-2xl object-cover" />}
      </div>
    </header>
    <nav aria-label="Exhibition chapters" className="mx-auto grid max-w-6xl gap-3 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
      {dates.map((s,i)=><a key={s.id} href={`#${s.id}`} className="rounded-xl border border-black/15 p-4 font-bold hover:underline" style={{background:theme.surface}}><span className="mr-2" style={{color:theme.primary}}>{String(i+1).padStart(2,'0')}</span>{s.title}</a>)}
    </nav>
    {dates.map((chapter,i)=>{
      const facts=config.sections.find(s=>s.id===`facts-${i+1}`);
      const prompt=config.sections.find(s=>s.id===`think-${i+1}`);
      const image=images[chapter.id];
      return <section key={chapter.id} id={chapter.id} className="scroll-mt-6 border-t border-black/10 px-6 py-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest" style={{color:theme.primary}}>{chapter.eyebrow}</p>
          <div className="mt-4 grid items-center gap-8 md:grid-cols-2">
            <div><p className="text-4xl font-black md:text-6xl" style={{color:theme.primary}}>{chapter.date}</p><h2 className="mt-3 text-3xl font-black md:text-5xl">{chapter.title}</h2></div>
            {image && <figure><img src={image.src} alt={image.alt} loading="lazy" className="max-h-96 w-full rounded-xl object-contain" />{image.credit && <figcaption className="mt-2 text-sm">{image.credit} {image.source && <a href={image.source} className="underline" target="_blank" rel="noreferrer">Image record</a>}</figcaption>}</figure>}
          </div>
          {facts?.type==='facts' && <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{facts.facts.map(f=><article key={f.title} className="rounded-xl p-6 shadow-sm" style={{background:theme.surface}}><h3 className="text-xl font-bold" style={{color:theme.primary}}>{f.title}</h3><p className="mt-3 text-lg leading-relaxed">{f.text}</p></article>)}</div>}
          {prompt?.type==='statement' && <aside className="mt-6 rounded-xl p-5" style={{background:theme.dark,color:theme.surface}}><p className="text-sm font-bold uppercase tracking-widest" style={{color:theme.accent}}>Think and discuss</p><p className="mt-2 text-lg">{prompt.text}</p></aside>}
          <div className="mt-5 flex flex-wrap gap-4 text-sm">{chapter.sourceRefs?.map(ref=>{const source=config.sources.find(s=>s.id===ref.sourceId);return source && <a key={ref.sourceId} href={source.url} target="_blank" rel="noreferrer" className="underline">Read more: {source.name}</a>})}</div>
        </div>
      </section>;
    })}
    <footer className="px-6 py-12 text-center" style={{background:theme.dark,color:theme.surface}}><h2 className="text-3xl font-bold">History continues</h2><p className="mx-auto mt-4 max-w-xl">First Nations peoples are living communities, not just people from the past.</p><Link href={config.regionHref} className="mt-6 inline-block underline">Return to {config.regionName}</Link></footer>
  </main>;
}
