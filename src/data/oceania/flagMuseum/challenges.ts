import type { MuseumChallenge } from "@/components/shared/flag-museum/DiscoveryRoom";
import { oceaniaMuseumFlags } from "./flags";

const previewFlagIds = [
  "papua-new-guinea",
  "palau",
  "tonga",
  "vanuatu",
  "fiji",
  "samoa",
];

export const oceaniaMuseumChallenges: MuseumChallenge[] = [
  {
    id: "flag-detective",
    title: "The Flag Detective",
    description:
      "Put your knowledge to the test. How many flags of the Pacific can you recognise?",
    href: "/oceania/flag-museum/guess-the-flag",
    preview: {
      type: "flags",
      images: oceaniaMuseumFlags
        .filter((flag) => previewFlagIds.includes(flag.id))
        .map((flag) => flag.image),
    },
  },
  {
    id: "pacific-navigator",
    title: "The Pacific Navigator",
    description:
      "Explore the Pacific Ocean and discover where each flag belongs in this interactive map challenge.",
    href: "/oceania/flag-museum/match-the-flag",
    preview: {
      type: "map",
      image: "/images/continents/oceania/map/map1.png",
    },
  },
];
