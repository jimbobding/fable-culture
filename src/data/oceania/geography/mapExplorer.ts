// Oceania-specific map data and learning prompts.
export type GeographyMap = {
  name: string;
  src: string;
  alt: string;
  credit: string;
  source?: string;
  license?: string;
  licenseUrl?: string;
};

export type GeographyTopic = {
  id: string;
  tab: string;
  title: string;
  intro: string;
  maps: [GeographyMap, ...GeographyMap[]];
  lookFor: string;
  fact: string;
  tasks: string[];
  hint: string;
  learn?: { label: string; url: string };
  caseStudy?: { title: string; image: string; alt: string; text: string; url?: string; source?: string };
};

export const oceaniaGeographyTopics: [GeographyTopic, ...GeographyTopic[]] = [
  {
    "id": "location",
    "tab": "Where is Oceania?",
    "title": "Find your bearings",
    "intro": "Oceania spans the Pacific Ocean. It includes Australia, Aotearoa New Zealand and many island countries and territories.",
    "maps": [
      {
        "name": "Oceania in the world",
        "src": "/images/continents/oceania/map/geography/world-location.png",
        "alt": "World map highlighting Oceania and some areas often included in the region",
        "credit": "CIA World Factbook (adapted map)",
        "source": "https://commons.wikimedia.org/wiki/File:LocationOceania.png",
        "license": "Public domain",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
      }
    ],
    "lookFor": "Find the highlighted region, the large area of ocean around it and the nearest land in Asia. Different maps can use slightly different regional definitions.",
    "fact": "Oceania is a geographic region, not a single country. A flat world map can also change how places look in size and shape.",
    "tasks": [
      "Find the United Kingdom, then find Australia. Describe where Australia is in relation to the UK.",
      "Which continent sits closest to the western part of Oceania? What ocean surrounds most of its islands?"
    ],
    "hint": "Look to the south-east of Asia. The Pacific Ocean stretches across the right and left sides of many world maps."
  },
  {
    "id": "countries",
    "tab": "Countries & islands",
    "title": "Read the island maps",
    "intro": "The same places can be represented in different ways. Switch between these two maps and compare what each one helps you see.",
    "maps": [
      {
        "name": "Island locations",
        "src": "/images/continents/oceania/map/map1.png",
        "alt": "Map showing locations and names of islands across Oceania",
        "credit": "Existing Fable Culture classroom map — source verification pending."
      },
      {
        "name": "Countries & territories",
        "src": "/images/continents/oceania/map/map-oceania-1.jpeg",
        "alt": "Map showing countries, island groups, territories, latitude lines and the International Date Line",
        "credit": "Existing Fable Culture classroom map — source verification pending."
      }
    ],
    "lookFor": "Compare the names, island shapes and surrounding lines. A dot or label can help you locate an island too small to draw clearly.",
    "fact": "Lines around island groups do not mean that all the enclosed area is dry land. Some map labels also reflect older political information, so use these maps for location rather than as a current legal boundary reference.",
    "tasks": [
      "Locate Samoa, Fiji and Tonga on both maps. Which is easiest to use and why?",
      "Find the Equator, then choose one island north of it and one island south of it."
    ],
    "hint": "The Equator is the line marked 0°. Fiji and Tonga are south of it. The Marshall Islands are north of it."
  },
  {
    "id": "relief",
    "tab": "Extreme landscapes",
    "title": "Read the shape of the land",
    "intro": "A relief map shows the shape of the land and the seafloor. It helps you see mountains, valleys and ocean basins rather than just political borders.",
    "maps": [
      {
        "name": "Land and ocean relief",
        "src": "/images/continents/oceania/map/geography/oceania-relief.jpg",
        "alt": "Shaded relief map showing Oceania's landforms and ocean floor",
        "credit": "Uwe Dedering / Natural Earth / SRTM30plus",
        "source": "https://commons.wikimedia.org/wiki/File:Oceania_laea_relief_location_map.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    ],
    "lookFor": "Look for raised, textured mountain areas and contrasting deep ocean areas. A relief map uses shading to help show changes in height and depth.",
    "fact": "Oceania has very different landscapes: inland Australia, high mountain ranges in New Guinea and the Southern Alps of New Zealand.",
    "tasks": [
      "Compare the terrain of Australia, New Guinea and New Zealand. Where can you see mountainous areas?",
      "Find a place with a landscape different from your own. Write two things you notice about it."
    ],
    "hint": "The long, rugged mountain ranges are particularly noticeable through New Guinea and across New Zealand's South Island.",
    "caseStudy": {
      "title": "Aoraki / Mount Cook",
      "image": "/images/continents/oceania/countries/new-zealand/places/aoraki-mount-cook.jpg",
      "alt": "Aoraki Mount Cook in New Zealand",
      "text": "At 3,724 metres, Aoraki / Mount Cook is New Zealand's highest mountain.",
      "url": "https://teara.govt.nz/en/mountains",
      "source": "Te Ara — Mountains"
    }
  },
  {
    "id": "volcanoes",
    "tab": "Ring of Fire",
    "title": "Why is the Pacific so active?",
    "intro": "The Pacific Ring of Fire is a belt of tectonic activity around much of the Pacific. Earthquakes and volcanic eruptions are especially common near plate boundaries.",
    "maps": [
      {
        "name": "Pacific Ring of Fire",
        "src": "/images/continents/oceania/map/geography/ring-of-fire.png",
        "alt": "USGS map showing volcanic arcs and ocean trenches around the Pacific Basin",
        "credit": "U.S. Geological Survey (USGS)",
        "source": "https://commons.wikimedia.org/wiki/File:Pacific_Ring_of_Fire.png",
        "license": "Public domain",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
      }
    ],
    "lookFor": "Follow the curved belt around the Pacific and the blue-green ocean trenches. Notice that activity follows particular zones rather than being spread evenly.",
    "fact": "Earth's outer shell is divided into moving tectonic plates. Where one plate sinks beneath another, this can help form volcanic arcs.",
    "tasks": [
      "Trace part of the Ring of Fire on the map. Which areas near Oceania lie along the belt?",
      "Why might two islands in the same ocean experience different levels of volcanic activity?"
    ],
    "hint": "Compare the locations of New Zealand and Papua New Guinea with the relatively stable interior of Australia. Activity is concentrated along plate boundaries.",
    "learn": {
      "label": "USGS — What is the Ring of Fire?",
      "url": "https://www.usgs.gov/faqs/what-ring-fire"
    },
    "caseStudy": {
      "title": "Rabaul, Papua New Guinea",
      "image": "/images/continents/oceania/countries/papua-new-guinea/places/rabaul-tavurvur-volcano.jpg",
      "alt": "Rabaul Tavurvur volcano",
      "text": "Rabaul is a volcanic caldera on the island of New Britain. It is part of the Bismarck volcanic arc.",
      "url": "https://volcano.si.edu/volcano.cfm?vn=252140",
      "source": "Smithsonian Global Volcanism Program"
    }
  },
  {
    "id": "reefs",
    "tab": "Coral reefs",
    "title": "Life beneath the Pacific",
    "intro": "Many reef-building corals thrive in warm, light-filled, shallow tropical and subtropical seas. The Pacific has many of these habitats.",
    "maps": [
      {
        "name": "Where reef-building corals occur",
        "src": "/images/continents/oceania/map/geography/coral-reef-distribution.jpg",
        "alt": "NOAA global map with red dots showing the distribution of reef-building corals",
        "credit": "NOAA National Ocean Service",
        "source": "https://commons.wikimedia.org/wiki/File:Global_Reef_Distribution.jpg",
        "license": "Public domain",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
      }
    ],
    "lookFor": "Each red dot shows a location of reef-building corals. Look for patterns in their distribution around the Equator and the nearby latitudes.",
    "fact": "Corals are animals. Many reef-building corals live with algae that use sunlight, which helps explain why many grow in clear, shallow water.",
    "tasks": [
      "Find eastern Australia and the Pacific islands. How are the red dots distributed around them?",
      "Compare this map with the island map. Why do you think many reefs occur near islands and coastlines?"
    ],
    "hint": "Notice how many dots cluster in the tropical zone. Warm, shallow waters with enough sunlight can support many reef-building corals.",
    "learn": {
      "label": "NOAA — Where are corals found?",
      "url": "https://oceanservice.noaa.gov/education/tutorial_corals/coral05_distribution.html"
    },
    "caseStudy": {
      "title": "Great Barrier Reef, Australia",
      "image": "/images/continents/oceania/countries/australia/places/great-barrier-reef.jpg",
      "alt": "Great Barrier Reef in Australia",
      "text": "Explore the reef along the coast of north-eastern Australia and look at its location on the NOAA map."
    }
  }
];
