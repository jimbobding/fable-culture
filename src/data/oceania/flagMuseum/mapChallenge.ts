import { oceaniaMapAreas } from "../mapAreas";
import type { Area } from "../mapAreas";

const additionalAreas: Area[] = [
  {
    name: "Tokelau",
    slug: "tokelau",
    showLabel: true,
    shape: "circle",
    coords: [770, 475, 14],
  },
  {
    name: "Northern Mariana Islands",
    slug: "northern-mariana-islands",
    shape: "circle",
    coords: [350, 198, 20],
  },
  {
    name: "Guam",
    slug: "guam",
    shape: "circle",
    coords: [326, 249, 20],
  },
  {
    name: "New Caledonia",
    slug: "new-caledonia",
    shape: "circle",
    coords: [535, 585, 22],
  },
  {
    name: "Wallis and Futuna",
    slug: "wallis-and-futuna",
    shape: "circle",
    coords: [702, 502, 15],
  },
  {
    name: "American Samoa",
    slug: "american-samoa",
    shape: "circle",
    coords: [768, 521, 8],
  },
  {
    name: "Niue",
    slug: "niue",
    shape: "circle",
    coords: [778, 572, 17],
  },
  {
    name: "Cook Islands",
    slug: "cook-islands",
    shape: "circle",
    coords: [886, 607, 22],
  },
  {
    name: "French Polynesia",
    slug: "french-polynesia",
    shape: "circle",
    coords: [1035, 511, 25],
  },
  {
    name: "Norfolk Island",
    slug: "norfolk-island",
    shape: "circle",
    coords: [557, 681, 22],
  },
];

export const oceaniaFlagMapAreas: Area[] = [
  ...oceaniaMapAreas.map((area) =>
    area.slug === "samoa"
      ? {
          ...area,
          coords: [749, 518, 9],
        }
      : area.slug === "tonga"
        ? { ...area, coords: [729, 583, 25] }
        : area,
  ),
  ...additionalAreas,
];

export const oceaniaFlagMapAliases: Record<string, string> = {
  "federated-states-of-micronesia": "micronesia",
};

export const oceaniaFlagMapViews = [
  {
    id: "central-pacific",
    label: "Central Pacific",
    x: 560,
    y: 380,
    width: 360,
    height: 360,
  },
  {
    id: "western-pacific",
    label: "Western Pacific",
    x: 150,
    y: 110,
    width: 580,
    height: 580,
  },
];

export const oceaniaFlagMapConfig = {
  views: oceaniaFlagMapViews,
  mapImage: "/images/continents/oceania/map/map1.png",
  mapWidth: 1200,
  mapHeight: 1200,
  areas: oceaniaFlagMapAreas,
  aliases: oceaniaFlagMapAliases,
};
