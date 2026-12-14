import type { WildlifeHabitat } from "./types";

type Props = {
  habitats: WildlifeHabitat[];
  selectedId: string;
  capturedIds: string[];
  onSelect: (id: string) => void;
};

export default function WildlifeHabitatSelector({
  habitats,
  selectedId,
  capturedIds,
  onSelect,
}: Props) {
  return (
    <nav aria-label="Expedition habitats"
      className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {habitats.map((habitat) => {
        const selected = habitat.id === selectedId;
        const found = habitat.animals.filter(
          (animal) => capturedIds.includes(animal.id)
        ).length;

        return (
          <button
            key={habitat.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(habitat.id)}
            className={`relative min-h-36 overflow-hidden rounded-2xl
              border-2 text-left transition
              focus-visible:outline-4 focus-visible:outline-amber-400
              ${selected ? "border-amber-400" : "border-white/15"}`}
          >
            <img src={habitat.image} alt=""
              className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t
              from-black via-black/50 to-transparent" />
            <div className="relative flex min-h-36 flex-col justify-end p-4">
              <span className="text-2xl">{habitat.icon}</span>
              <span className="font-black text-white">{habitat.name}</span>
              <span className="text-xs text-white/80">
                {found} / {habitat.animals.length} discovered
              </span>
            </div>
          </button>
        );
      })}
    </nav>
  );
}
