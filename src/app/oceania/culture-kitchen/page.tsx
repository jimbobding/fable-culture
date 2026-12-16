import "./kitchen.css";
import CultureKitchenPage from "@/components/shared/culture-kitchen/CultureKitchenPage";
import { dishes, ingredients, theme } from "@/data/oceania/cultureKitchen/cultureKitchen";
export default function OceaniaCultureKitchenPage() { return <CultureKitchenPage region="oceania" regionName="Oceania" backHref="/oceania" dishes={dishes} ingredients={ingredients} theme={theme} countries={[
  "Australia",
  "New Zealand",
  "Papua New Guinea",
  "Fiji",
  "Solomon Islands",
  "Vanuatu",
  "Samoa",
  "Tonga",
  "Kiribati",
  "Tuvalu",
  "Nauru",
  "Palau",
  "Marshall Islands",
  "Federated States of Micronesia",
  "Guam",
  "Northern Mariana Islands",
  "Tahiti (French Polynesia)",
  "Hawaii"
]} intro="Explore Pacific flavours and Australian and New Zealand foods. These classroom adaptations are draft recipes: check allergies and cook with staff supervision." />; }
