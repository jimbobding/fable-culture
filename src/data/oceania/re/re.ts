import type { REConfig } from "@/components/shared/re/types";

const images = "/images/continents/oceania/countries";

export const oceaniaRE: REConfig = {
  region: "oceania",
  regionName: "Oceania",
  backHref: "/oceania",

  hero: {
    eyebrow: "RE · Belief · Identity · Meaning",
    title: "Belief across Oceania",
    intro:
      "Explore sacred landscapes, living cultural traditions and the different religions and worldviews found across Australia, New Zealand and the Pacific Islands.",
    enquiryQuestion:
      "How do our beliefs connect us to people, places and the world around us?",
    image: `${images}/australia/uluru-red-centre-landscape.jpg`,
    imageAlt: "Uluru in Central Australia",
  },

  beliefGroups: [
    {
      id: "indigenous",
      eyebrow: "Living cultures",
      title: "Indigenous beliefs and traditions",
      intro:
        "Discover how different communities connect with their ancestors, their environment and their cultural identity.",
      beliefIds: [
        "aboriginal-worldviews",
        "maori-worldviews",
        "polynesian-traditions",
        "melanesian-traditions",
        "micronesian-traditions",
      ],
    },
    {
      id: "religion-today",
      eyebrow: "Religion and worldviews",
      title: "Religion in Oceania today",
      intro:
        "Christianity is widespread across the Pacific, while Hinduism has an important presence in Fiji. Oceania is also home to Muslim, Buddhist, Sikh and Jewish communities, as well as people with other beliefs or no religion.",
      beliefIds: ["christianity", "hinduism"],
    },
  ],

  showResourceBoxes: true,
  resourceBoxIds: ["christianity", "hinduism"],

  beliefs: [
    {
      id: "aboriginal-worldviews",
      title: "Aboriginal Australian worldviews",
      subtitle: "Country, ancestry and the Dreaming",
      summary:
        "Aboriginal Australian peoples have many different spiritual traditions. For Aṉangu, Tjukurpa connects traditional law, ancestors, spirituality and responsibilities towards the land. The Dreaming is an English term often used when discussing Aboriginal beliefs, but different communities have their own words and understandings.",
      image: `${images}/australia/uluru-red-centre-landscape.jpg`,
      imageAlt: "Uluru in Central Australia",
      keyIdeas: ["Country", "Ancestors", "Spirituality", "Responsibility"],
      importantNote:
        "Some cultural knowledge is sacred or restricted. We should respect the knowledge that communities choose to share.",
      places: ["Australia", "Central Australia"],
      sources: [
        {
          label: "Discover Tjukurpa",
          organisation: "Parks Australia",
          href: "https://uluru.gov.au/discover/culture/tjukurpa/",
        },
      ],
    },
    {
      id: "maori-worldviews",
      title: "Māori worldviews",
      subtitle: "Ancestry, identity and the natural world",
      summary:
        "Whakapapa describes relationships through ancestry and genealogy. In Māori worldviews, connections between people, ancestors and the natural world can carry deep spiritual meaning. Marae are important places for community gatherings and cultural life.",
      image: `${images}/new-zealand/fact-file/maori-marae-meeting-house.jpg`,
      imageAlt: "Māori meeting house",
      keyIdeas: ["Whakapapa", "Whānau", "Mana", "Marae"],
      importantNote:
        "Māori communities have different traditions and individuals may hold different religious beliefs.",
      places: ["Aotearoa New Zealand"],
      sources: [
        {
          label: "Whakapapa – genealogy and Māori worldviews",
          organisation: "Te Ara – Encyclopedia of New Zealand",
          href: "https://teara.govt.nz/en/whakapapa-genealogy",
        },
      ],
    },
    {
      id: "polynesian-traditions",
      title: "Polynesian traditions",
      subtitle: "Family, ancestry and ceremony",
      summary:
        "Across Polynesia, communities have developed many different spiritual and cultural traditions. Ancestry, family and respect for others are important in many communities. In Samoa, the ʻava ceremony is one example of a customary gathering that expresses hospitality and respect.",
      image: `${images}/samoa/cultural-spotlight/samoan-ava-ceremony.jpg`,
      imageAlt: "Samoan ʻava ceremony",
      keyIdeas: ["Family", "Ancestry", "Respect", "Ceremony"],
      importantNote:
        "Cultural ceremonies are not necessarily acts of religious worship.",
      places: ["Samoa", "Tonga", "Polynesia"],
      sources: [
        {
          label: "The Sāmoan ʻava ceremony",
          organisation: "Auckland Museum",
          href: "https://www.aucklandmuseum.com/discover/collections/collection-highlights/samoan-ava-ceremony",
        },
        {
          label: "Explore a traditional ʻava bowl",
          organisation: "Museum of New Zealand Te Papa Tongarewa",
          href: "https://collections.tepapa.govt.nz/object/215542",
        },
      ],
    },
    {
      id: "melanesian-traditions",
      title: "Melanesian traditions",
      subtitle: "Community, land and belonging",
      summary:
        "Melanesia is home to many different peoples and languages. Local traditions may connect community life with land, ancestry and spirituality. In Fiji, sharing kava can be an important part of welcoming visitors and marking special occasions.",
      image: `${images}/fiji/fact-file/fijian-kava-ceremony.jpg`,
      imageAlt: "Traditional Fijian kava ceremony",
      keyIdeas: ["Community", "Land", "Hospitality", "Tradition"],
      importantNote:
        "There is no single Melanesian religion. Cultural practices vary between communities.",
      places: ["Fiji", "Papua New Guinea", "Solomon Islands", "Vanuatu"],
      sources: [
        {
          label: "Yaqona and Fijian cultural traditions",
          organisation: "University of Cambridge – Museum of Archaeology and Anthropology",
          href: "https://maa.cam.ac.uk/fiji-yaqona",
        },
      ],
    },
    {
      id: "micronesian-traditions",
      title: "Micronesian traditions",
      subtitle: "Island communities and cultural identity",
      summary:
        "Micronesian communities have diverse histories and spiritual traditions. Knowledge, stories, family relationships and cultural practices can help people maintain connections with their islands and ancestors. Dance is one way communities may express their identity.",
      image: `${images}/kiribati/cultural-spotlight/kiribati-traditional-dance.jpg`,
      imageAlt: "Traditional dance in Kiribati",
      keyIdeas: ["Identity", "Ancestry", "Community", "Cultural knowledge"],
      importantNote:
        "Traditional dance does not necessarily represent a religious ceremony.",
      places: ["Kiribati", "Palau", "Marshall Islands", "Micronesia"],
      sources: [
        {
          label: "Kiribati culture, dance and storytelling",
          organisation: "Commonwealth Portal",
          href: "https://www.commonwealthportal.org/country/kiribati/cultural-insights/culture-history/",
        },
        {
          label: "Traditional songs and dance chants from Kiribati",
          organisation: "Ethnologisches Museum",
          href: "https://www.smb.museum/en/museums-institutions/ethnologisches-museum/collection-research/research/songs-and-dance-chants-from-the-pacific-state-of-kiribati/",
        },
      ],
    },
    {
      id: "christianity",
      title: "Christianity",
      subtitle: "Faith and community across the Pacific",
      summary:
        "Christianity centres on the life and teachings of Jesus Christ. Missionaries helped spread Christianity across Oceania, often during periods of colonisation. Today, churches play an important role in many Pacific communities, with worship and celebrations reflecting local cultures.",
      keyIdeas: ["Jesus", "Bible", "Prayer", "Church", "Community"],
      importantNote:
        "Christian traditions differ, and not everyone in a predominantly Christian country is Christian.",
      places: ["Samoa", "Tonga", "Fiji", "Australia", "New Zealand"],
      resourceBoxId: "christianity",
      sources: [
        {
          label: "Pacific churches and community life",
          organisation: "Te Ara – Encyclopedia of New Zealand",
          href: "https://teara.govt.nz/en/pacific-churches-in-new-zealand",
        },
      ],
    },
    {
      id: "hinduism",
      title: "Hinduism",
      subtitle: "Faith and Indian heritage in Fiji",
      summary:
        "Hinduism includes many religious traditions, beliefs and ways of worship. Many people of Indian heritage in Fiji are descended from workers brought there under British colonial indenture. Hindu temples and celebrations such as Diwali are part of Fiji's religious landscape.",
      keyIdeas: ["Dharma", "Karma", "Worship", "Mandir", "Diwali"],
      places: ["Fiji", "Australia", "New Zealand"],
      resourceBoxId: "hinduism",
      sources: [
        {
          label: "Hindu beliefs and traditions",
          organisation: "Te Ara – Encyclopedia of New Zealand",
          href: "https://teara.govt.nz/en/diverse-religions/print",
        },
        {
          label: "Fijian communities, culture and religion",
          organisation: "Te Ara – Encyclopedia of New Zealand",
          href: "https://teara.govt.nz/en/fijians/print",
        },
      ],
    },
    {
      id: "islam",
      title: "Islam",
      subtitle: "Muslim communities across Oceania",
      summary:
        "Muslims believe in one God and follow the teachings of Islam. Muslim communities in Oceania include people from many different cultural backgrounds. Mosques provide places for prayer, learning and community gatherings.",
      keyIdeas: ["Allah", "Qur'an", "Prayer", "Mosque", "Ramadan"],
      places: ["Australia", "Fiji", "New Zealand"],
      resourceBoxId: "islam",
    },
    {
      id: "buddhism",
      title: "Buddhism",
      subtitle: "Understanding suffering and developing compassion",
      summary:
        "Buddhist traditions draw on the teachings of the Buddha. Meditation, ethical living and compassion are important in many Buddhist communities. Australia and New Zealand are home to Buddhist temples and communities from different traditions.",
      keyIdeas: ["Buddha", "Meditation", "Compassion", "Wisdom", "Temple"],
      places: ["Australia", "New Zealand"],
      resourceBoxId: "buddhism",
    },
    {
      id: "sikhism",
      title: "Sikhism",
      subtitle: "Equality, service and community",
      summary:
        "Sikhism teaches belief in one God, equality and service to others. Sikh communities in Australia and New Zealand gather at gurdwaras. Langar is a community meal that welcomes people regardless of their background.",
      keyIdeas: ["Equality", "Service", "Guru Granth Sahib", "Gurdwara", "Langar"],
      places: ["Australia", "New Zealand"],
      resourceBoxId: "sikhism",
    },
    {
      id: "judaism",
      title: "Judaism",
      subtitle: "Faith, heritage and community",
      summary:
        "Judaism is an ancient religious tradition with a strong connection to Jewish history and identity. Jewish communities in Oceania include people with different religious practices and cultural backgrounds. Synagogues can provide places for worship, learning and community life.",
      keyIdeas: ["Torah", "Shabbat", "Synagogue", "Tradition", "Community"],
      places: ["Australia", "New Zealand"],
      resourceBoxId: "judaism",
    },
    {
      id: "non-religious",
      title: "Non-religious worldviews",
      subtitle: "Values, meaning and personal identity",
      summary:
        "Many people in Oceania do not identify with a religion. People may describe themselves as atheist, agnostic, humanist or simply non-religious. They can have strong values and ideas about how to live, care for others and understand the world.",
      image: `${images}/australia/places/sydney-opera-house.jpg`,
      imageAlt: "Sydney Opera House in Australia",
      keyIdeas: ["Values", "Reason", "Personal choice", "Ethics"],
      importantNote:
        "Having no religion does not mean having no beliefs or values.",
      places: ["Australia", "New Zealand", "Across Oceania"],
    },
  ],

  enquiries: [
    {
      id: "uluru",
      title: "More than a rock",
      image: `${images}/australia/uluru-red-centre-landscape.jpg`,
      imageAlt: "Uluru in Central Australia",
      lookPrompt: "What can you see in this landscape?",
      thinkPrompt: "Why might this place be especially important to a community?",
      revealTitle: "A sacred landscape",
      revealText:
        "Uluru has deep spiritual and cultural importance for Aṉangu. It is connected to Tjukurpa, traditional law and responsibilities towards Country.",
      bigQuestion: "How can we show respect for a place that is sacred to others?",
      relatedBeliefIds: ["aboriginal-worldviews"],
    },
    {
      id: "marae",
      title: "A place to belong",
      image: `${images}/new-zealand/fact-file/maori-marae-meeting-house.jpg`,
      imageAlt: "Māori meeting house",
      lookPrompt: "What details can you notice on this building?",
      thinkPrompt: "Why might a community need a special gathering place?",
      revealTitle: "The marae",
      revealText:
        "A marae is an important Māori gathering place. It can bring people together for ceremonies, meetings and significant moments in community life.",
      bigQuestion: "What places make you feel that you belong?",
      relatedBeliefIds: ["maori-worldviews"],
    },
    {
      id: "samoan-ceremony",
      title: "Welcoming others",
      image: `${images}/samoa/cultural-spotlight/samoan-ava-ceremony.jpg`,
      imageAlt: "Samoan ʻava ceremony",
      lookPrompt: "What objects and people can you notice?",
      thinkPrompt: "How do different communities welcome visitors?",
      revealTitle: "The ʻava ceremony",
      revealText:
        "The Samoan ʻava ceremony is a customary way of showing respect and welcoming people on important occasions.",
      bigQuestion: "Why are traditions important to communities?",
      relatedBeliefIds: ["polynesian-traditions"],
    },
  ],

  practices: [],
  sacredItems: [],
  comparisons: [],
  bigQuestions: [],

  sources: [
    {
      label: "Tjukurpa and Aṉangu culture",
      organisation: "Parks Australia",
      href: "https://uluru.gov.au/discover/culture/tjukurpa/",
    },
    {
      label: "Religious affiliation in Australia",
      organisation: "Australian Bureau of Statistics",
      href: "https://www.abs.gov.au/articles/religious-affiliation-australia",
    },
  ],

  theme: {
    background: "#F7F1E5",
    surface: "#FFFCF6",
    surfaceAlt: "#E9DFCF",
    text: "#392D24",
    mutedText: "#67584B",
    primary: "#253E42",
    secondary: "#A04D2E",
    accent: "#D6AC64",
  },
};
