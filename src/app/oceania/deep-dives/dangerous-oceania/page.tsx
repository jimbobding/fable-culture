import WildlifeExpedition from
  "@/components/shared/deep-dive/wildlife/WildlifeExpedition";

import { dangerousOceania } from
  "@/data/oceania/deepDives/dangerousOceania";

export default function DangerousOceaniaPage() {
  return <WildlifeExpedition config={dangerousOceania} />;
}
