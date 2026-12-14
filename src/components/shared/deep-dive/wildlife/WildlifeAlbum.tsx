import type { WildlifeAnimal, WildlifeHabitat } from "./types";

type Props = {
  habitats: WildlifeHabitat[];
  capturedIds: string[];
  onInspect: (animal: WildlifeAnimal) => void;
  onCertificate: () => void;
};

export default function WildlifeAlbum({
  habitats,
  capturedIds,
  onInspect,
  onCertificate,
}: Props) {
  const total = habitats.reduce(
    (sum, habitat) => sum + habitat.animals.length, 0
  );

  return (
    <section id="wildlife-album"
      className="scroll-mt-8 rounded-3xl bg-[#e8dfc9] p-5 text-slate-900 sm:p-8">

      <p className="text-xs font-black uppercase tracking-widest text-emerald-800">
        Expedition collection
      </p>

      <h2 className="mt-2 text-4xl font-black">
        Your wildlife album
      </h2>

      <p className="mt-3 font-bold" aria-live="polite">
        {capturedIds.length} of {total} photographed
      </p>

      <progress
        aria-label="Wildlife album progress"
        value={capturedIds.length}
        max={total}
        className="mt-3 h-3 w-full accent-emerald-700"
      />

      <div className="mt-8 space-y-10">
        {habitats.map((habitat) => {
          const count = habitat.animals.filter(
            (animal) => capturedIds.includes(animal.id)
          ).length;

          return (
            <section key={habitat.id}
              className="border-t border-stone-400/40 pt-6">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-black">
                    {habitat.icon} {habitat.name}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    {habitat.location}
                  </p>
                </div>

                <span className="rounded-full bg-emerald-900 px-4 py-2 text-sm font-bold text-white">
                  {count} / {habitat.animals.length} discovered
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {habitat.animals.map((animal, index) => {
                  const found = capturedIds.includes(animal.id);

                  return (
                    <button
                      key={animal.id}
                      type="button"
                      disabled={!found}
                      onClick={() => onInspect(animal)}
                      className={`rounded-sm bg-white p-2 pb-4 shadow-md transition
                        ${index % 2 === 0 ? "-rotate-1" : "rotate-1"}
                        ${found ? "hover:rotate-0 hover:scale-105" : ""}`}
                    >
                      {found ? (
                        <img
                          src={animal.image}
                          alt={animal.imageAlt}
                          className="aspect-square w-full object-cover"
                        />
                      ) : (
                        <div className="flex aspect-square items-center justify-center bg-slate-200 text-3xl text-slate-400">
                          ?
                        </div>
                      )}

                      <p className="mt-3 text-center text-xs font-black">
                        {found ? animal.name : "Undiscovered"}
                      </p>
                    </button>
                  );
                })}
              </div>

              {count === habitat.animals.length && (
                <p className="mt-5 font-bold text-emerald-800">
                  ✓ Habitat collection complete!
                </p>
              )}
            </section>
          );
        })}
      </div>

      {capturedIds.length === total && (
        <p className="mt-8 rounded-xl bg-emerald-800 p-5 text-center text-xl font-black text-white">
          Expedition complete! Every animal photographed.
          <button type="button" onClick={onCertificate} className="mt-4 block w-full rounded-full bg-white px-4 py-3 text-emerald-900">Print your expedition certificate</button>
        </p>
      )}
    </section>
  );
}
