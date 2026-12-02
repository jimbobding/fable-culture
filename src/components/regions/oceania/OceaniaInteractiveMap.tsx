"use client";

import Link from "next/link";
import { useState } from "react";

import { oceaniaMapAreas as areas } from "@/data/oceania/mapAreas";

export default function OceaniaInteractiveMap() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative w-full overflow-hidden rounded-[20px]">
      <img
        src="/images/continents/oceania/map/map1.png"
        alt="Map of Oceania showing Australia, New Zealand and Pacific island countries"
        className="block h-auto w-full"
      />

      <svg
        viewBox="0 0 1200 1200"
        className="absolute inset-0 h-full w-full"
        role="group"
        aria-label="Clickable Oceania country map"
      >
        {areas.map((area, index) => {
          const isActive = active === area.slug;
          const common = {
            fill: isActive ? "#f5c57e" : "transparent",
            fillOpacity: isActive ? 0.45 : 0,
            stroke: isActive ? "#203d3b" : "transparent",
            strokeWidth: 3,
            className: "cursor-pointer transition-all duration-200",
          };

          const shape =
            area.shape === "circle" ? (
              <circle
                cx={area.coords[0]}
                cy={area.coords[1]}
                r={area.coords[2]}
                {...common}
              />
            ) : (
              <polygon
                points={area.coords.reduce((result, value, i) => {
                  if (i % 2 === 0) result.push(`${value},${area.coords[i + 1]}`);
                  return result;
                }, [] as string[]).join(" ")}
                {...common}
              />
            );

          return (
            <Link
              key={`${area.slug}-${index}`}
              href={`/oceania/${area.slug}`}
              aria-label={`Explore ${area.name}`}
              onMouseEnter={() => setActive(area.slug)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(area.slug)}
              onBlur={() => setActive(null)}
            >
              <title>{area.name}</title>
              {shape}
            </Link>
          );
        })}
      </svg>

      <div className="absolute bottom-3 left-3 rounded-full bg-[#203d3b]/90 px-4 py-2 text-xs font-bold text-white shadow-lg pointer-events-none">
        {active ? `Explore ${areas.find(a => a.slug === active)?.name}` : "Choose a country on the map"}
      </div>
    </div>
  );
}
