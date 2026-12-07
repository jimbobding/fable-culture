import type {
  CultureGalleryConfig,
  CultureGalleryTheme,
} from "@/components/shared/culture-gallery/types";

export const oceaniaCultureGalleryTheme: CultureGalleryTheme = {
  background: "#f4e8d1",
  surface: "#fff8eb",
  text: "#203d3b",
  mutedText: "#4b625d",
  palette: [
    "#007e91",
    "#f5c57e",
    "#bd633e",
    "#203d3b",
    "#387b70",
    "#b98b57",
    "#6ba9b5",
    "#a34f32",
  ],
};

export const oceaniaCultureGallery: CultureGalleryConfig = {
  intro:
    "Explore the art, craft and creative traditions of Oceania. Discover how people across Australia and the Pacific express their culture through art, then create and share something of your own.",

  creativeCulture: [
    {
      id: "western-desert-art",
      sources: [
        {
          title: "National Museum of Australia — Western Desert Art",
          url: "https://www.nma.gov.au/exhibitions/warakurna/western-desert-art",
        },
      ],
      title: "Western Desert Art",
      country: "Australia",
      image: "/images/continents/oceania/countries/australia/cultural-spotlight/western-desert-art.jpg",
      description: "Artists from Australia's Western Desert use colours, lines, dots and shapes to express stories, knowledge and connections to the land.",
      culturalNote: "For Aboriginal peoples, Country means much more than land. It includes connections to people, places, ancestors and the natural world. Some stories and designs are sacred or restricted.",
    },
    {
      id: "maori-pounamu-carving",
      sources: [
        {
          title: "Te Papa — Shaping pounamu",
          url: "https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/pounamu/watch-shaping-pounamu",
        },
      ],
      title: "Pounamu Carving",
      country: "New Zealand",
      image: "/images/continents/oceania/countries/new-zealand/cultural-spotlight/maori-pounamu-carving.jpg",
      description: "Pounamu is a treasured green stone that Māori artists shape and polish to create pendants, ornaments and other objects.",
      culturalNote: "Pounamu is a taonga, or treasure, that can carry important connections to family, identity and ancestry.",
    },
    {
      id: "fijian-masi",
      sources: [
        {
          title: "Te Papa — Pacific barkcloth and Fijian masi",
          url: "https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/tapa-barkcloth-art-in-the-pacific",
        },
      ],
      title: "Masi Barkcloth",
      country: "Fiji",
      image: "/images/continents/oceania/countries/fiji/cultural-spotlight/fijian-masi-tapa.jpg",
      description: "Fijian artists make masi by preparing and beating the inner bark of the paper mulberry tree. The cloth can then be decorated with striking patterns.",
      culturalNote: "Masi is used during important cultural occasions, ceremonies and celebrations.",
    },
    {
      id: "png-bilum",
      sources: [
        {
          title: "Woven Stories from Papua New Guinea",
          url: "https://artsandculture.google.com/project/woven-stories-from-papua-new-guinea",
        },
      ],
      title: "Bilum Making",
      country: "Papua New Guinea",
      image: "/images/continents/oceania/countries/papua-new-guinea/cultural-spotlight/papua-new-guinea-bilum-weaving.jpg",
      description: "Bilums are handmade bags created using looping techniques. Artists use natural fibres or modern yarns to produce colourful and distinctive designs.",
      culturalNote: "Bilums are practical everyday objects that can also express cultural identity, creativity and community connections.",
    },
    {
      id: "samoan-siapo",
      sources: [
        {
          title: "Te Papa — Samoan siapo",
          url: "https://collections.tepapa.govt.nz/object/84725",
        },
      ],
      title: "Siapo Barkcloth",
      country: "Samoa",
      image: "/images/continents/oceania/countries/samoa/cultural-spotlight/samoan-siapo-barkcloth.jpg",
      description: "Siapo is traditional Samoan barkcloth decorated with patterns and natural colours. Many designs draw inspiration from plants, animals and the surrounding environment.",
      culturalNote: "Making siapo is a skilled tradition through which cultural knowledge can be shared between generations.",
    },
    {
      id: "nguzunguzu-carving",
      sources: [
        {
          title: "Te Papa — Canoe carvings of West Solomon Islands",
          url: "https://blog.tepapa.govt.nz/2013/12/17/canoe-carvings-of-west-solomon-islands/",
        },
      ],
      title: "Nguzunguzu Canoe Carving",
      country: "Solomon Islands",
      image: "/images/continents/oceania/countries/solomon-islands/cultural-spotlight/nguzunguzu-canoe-carving.jpg",
      description: "Nguzunguzu are distinctive carved figures traditionally attached to the front of canoes in parts of the Solomon Islands.",
      culturalNote: "These figures were associated with protection during voyages and demonstrate the importance of the sea in island life.",
    },
    {
      id: "kiribati-dance-mats",
      sources: [
        {
          title: "Auckland Museum — Traditional Kiribati woven mat",
          url: "https://www.aucklandmuseum.com/collection/object/819323",
        },
      ],
      title: "Woven Dance Mats",
      country: "Kiribati",
      image: "/images/continents/oceania/countries/kiribati/cultural-spotlight/kiribati-woven-dance-mat.jpg",
      description: "Skilled makers prepare and weave pandanus leaves to create mats and other useful objects.",
      culturalNote: "Weaving connects natural materials, practical skills and cultural traditions, including community gatherings and performances.",
    },
    {
      id: "tongan-ngatu",
      sources: [
        {
          title: "Te Papa — Pacific barkcloth and Tongan ngatu",
          url: "https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/tapa-barkcloth-art-in-the-pacific",
        },
      ],
      title: "Ngatu Barkcloth",
      country: "Tonga",
      image: "/images/continents/oceania/countries/tonga/cultural-spotlight/tongan-ngatu-barkcloth.jpg",
      description: "Ngatu is traditional Tongan barkcloth made and decorated through a process that often brings groups of makers together.",
      culturalNote: "Ngatu is valued as a cultural treasure and is often presented during weddings, ceremonies and important family occasions.",
    },
  ],

  // Practical activities can be added through the Art Room admin.
  artRoom: [],
};
