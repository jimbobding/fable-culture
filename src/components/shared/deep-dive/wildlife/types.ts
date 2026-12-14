export type WildlifePosition = {
  x: number;
  y: number;
};

export type WildlifeAnimal = {
  id: string;
  name: string;
  scientificName?: string;
  image: string;
  imageAlt: string;
  description: string;
  fact: string;
  safetyNote: string;
  rarity: "common" | "uncommon" | "rare";
  position: WildlifePosition;
  activeAt?: "day" | "night" | "both";
  profile?: {
    group: string;
    distribution: string;
    habitat: string;
    diet: string;
    size: string;
    danger: string;
  };
  motion?: "drift" | "swim";
  sprite?: string;
  encounterSound?: string;
  concealed?: boolean;
};

export type WildlifeHabitat = {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  icon: string;
  animals: WildlifeAnimal[];
};

export type WildlifeTheme = {
  background: string;
  surface: string;
  text: string;
  primary: string;
  accent: string;
};

export type WildlifeConfig = {
  slug: string;
  regionName: string;
  regionHref: string;
  title: string;
  subtitle: string;
  intro: string;
  theme: WildlifeTheme;
  habitats: WildlifeHabitat[];
};

export type WildlifePhotograph = {
  animalId: string;
  habitatId: string;
  capturedAt: number;
};
