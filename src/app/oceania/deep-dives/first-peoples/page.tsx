import HistoricalExhibition from "@/components/shared/deep-dive/HistoricalExhibition";
import { firstPeoples } from "@/data/oceania/deepDives/firstPeoples";

const images = {
  "hero": {
    "src": "/images/continents/oceania/countries/australia/uluru-red-centre-landscape.jpg",
    "alt": "Uluru in Central Australia"
  },
  "chapter-2": {
    "src": "/images/continents/oceania/countries/australia/uluru-red-centre-landscape.jpg",
    "alt": "Uluru landscape"
  },
  "chapter-7": {
    "src": "/images/continents/oceania/countries/australia/figures/oodgeroo-noonuccal.jpg",
    "alt": "Oodgeroo Noonuccal"
  },
  "chapter-9": {
    "src": "/images/continents/oceania/countries/australia/figures/cathy-freeman.jpg",
    "alt": "Cathy Freeman"
  },
  "chapter-3": {
    "src": "/images/continents/oceania/deep-dives/first-peoples/sydney-cove-1788.jpg",
    "alt": "Historical watercolour of Sydney Cove by William Bradley",
    "credit": "William Bradley, Sydney Cove, Port Jackson, 1788. Mitchell Library, State Library of New South Wales. Public domain (Wikimedia Commons record).",
    "source": "https://commons.wikimedia.org/wiki/File:Sydney_Cove_Port_Jackson_1788.jpg"
  }
};

export default function FirstPeoplesPage() { return <HistoricalExhibition config={firstPeoples} images={images} />; }
