import JourneyPage from "@/components/shared/deep-dive/journey/JourneyPage";
import { journeyThroughAotearoa } from "@/data/oceania/deepDives/journeyThroughAotearoa";
import "./aotearoa-journey.css";

export default function JourneyThroughAotearoaPage() {
  return <JourneyPage config={journeyThroughAotearoa} />;
}
