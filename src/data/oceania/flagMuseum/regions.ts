import type { FlagMuseumSection } from "@/components/shared/flag-museum/FlagMuseum";
import { getOceaniaFlagsByRegion } from "./flags";

export const oceaniaFlagSections: FlagMuseumSection[] = [
  {
    id: "australia-new-zealand",
    name: "Australia & New Zealand",
    description:
      "Explore Australia, New Zealand and Norfolk Island in the southwestern Pacific. Discover their unique wildlife, landscapes and island cultures.",
    flagCount: getOceaniaFlagsByRegion("australia-new-zealand").length,
  },
  {
    id: "melanesia",
    name: "Melanesia",
    description:
      "Melanesia lies in the southwestern Pacific Ocean. Its islands include tropical rainforests, volcanic mountains and coral reefs. The region is home to many different languages and cultures.",
    flagCount: getOceaniaFlagsByRegion("melanesia").length,
  },
  {
    id: "polynesia",
    name: "Polynesia",
    description:
      "Polynesia stretches across a huge area of the Pacific Ocean. Its many islands are connected by a remarkable history of ocean voyaging and navigation.",
    flagCount: getOceaniaFlagsByRegion("polynesia").length,
  },
  {
    id: "micronesia",
    name: "Micronesia",
    description:
      "Micronesia is a region of small islands and atolls in the western Pacific Ocean. Its communities have long traditions of sailing, fishing and navigating the sea.",
    flagCount: getOceaniaFlagsByRegion("micronesia").length,
  },
];
