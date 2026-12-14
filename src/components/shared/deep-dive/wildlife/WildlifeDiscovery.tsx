import type { WildlifeAnimal } from "./types";

type Props = {
  animal: WildlifeAnimal;
  onClose: () => void;
};

export default function WildlifeDiscovery({ animal, onClose }: Props) {
  return (
    <article className="overflow-hidden rounded-3xl
      border-2 border-amber-400 bg-slate-900">
      <img src={animal.image} alt={animal.imageAlt}
        className="aspect-video w-full object-cover" />

      <div className="p-6">
        <p role="status" className="text-xs font-black uppercase
          tracking-widest text-amber-400">
          Wildlife field guide
        </p>

        <h2 className="mt-3 text-3xl font-black">{animal.name}</h2>

        {animal.scientificName && (
          <p className="mt-1 italic text-slate-400">
            {animal.scientificName}
          </p>
        )}

        <p className="mt-4 leading-7 text-slate-200">
          {animal.description}
        </p>

        {animal.profile && (
          <dl className="mt-5 space-y-3 rounded-xl bg-white/5 p-4">
            {[
              ["Animal group", animal.profile.group],
              ["Where can I find it?", animal.profile.distribution],
              ["Natural habitat", animal.profile.habitat],
              ["Diet", animal.profile.diet],
              ["Size", animal.profile.size],
              ["Expedition activity", animal.activeAt === "night" ? "Night" : animal.activeAt === "day" ? "Day" : "Day and night"],
              ["Potential danger", animal.profile.danger],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-black text-amber-400">{label}</dt>
                <dd className="mt-1 text-sm leading-6">{value}</dd>
              </div>
            ))}
            <p className="text-xs text-slate-400">Activity in this game is simplified; real wildlife behaviour varies.</p>
          </dl>
        )}

        <div className="mt-5 rounded-xl bg-amber-400/10 p-4">
          <p className="font-black text-amber-400">Did you know?</p>
          <p className="mt-2">{animal.fact}</p>
        </div>

        <div className="mt-4 rounded-xl bg-white/5 p-4">
          <p className="font-black">Respect the wildlife</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {animal.safetyNote}
          </p>
        </div>

        <button type="button" onClick={onClose}
          className="mt-6 w-full rounded-full bg-amber-400
            px-5 py-3 font-black text-slate-950">
          Continue exploring →
        </button>
      </div>
    </article>
  );
}
