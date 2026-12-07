import CultureGalleryPage from "@/components/shared/culture-gallery/CultureGalleryPage";

import {
  oceaniaCultureGallery,
  oceaniaCultureGalleryTheme,
} from "@/data/oceania/cultureGallery/cultureGallery";

export default function OceaniaCultureGalleryPage() {
  return (
    <CultureGalleryPage
      region="oceania"
      regionName="Oceania"
      backHref="/oceania"
      countries={[
        "Australia",
        "Fiji",
        "Kiribati",
        "Marshall Islands",
        "Micronesia",
        "Nauru",
        "New Zealand",
        "Palau",
        "Papua New Guinea",
        "Samoa",
        "Solomon Islands",
        "Tonga",
        "Tuvalu",
        "Vanuatu",
      ]}
      config={oceaniaCultureGallery}
      theme={oceaniaCultureGalleryTheme}
      presentation={{
        galleryPlacement: "afterHero",
        artRoomPlacement: "afterHero",
        showEmptyArtRoom: true,
        showRegionalInspiration: true,
        inspirationFirst: true,
        invitationStyle: "compact",
        heroStyle: "studio",
        headingStyle: "classic",
        imageStyle: "clean",
        layoutStyle: "classic",
        patternStyle: "none",
        sectionStyle: "classic",
      }}
    />
  );
}
