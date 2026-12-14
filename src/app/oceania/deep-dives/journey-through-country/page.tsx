import JourneyPage from "@/components/shared/deep-dive/journey/JourneyPage";
import { journeyThroughCountry } from "@/data/oceania/deepDives/journeyThroughCountry";

export default function JourneyThroughCountryPage() {
  return <JourneyPage config={journeyThroughCountry} />;
}
