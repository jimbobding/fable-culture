import type { JourneyConfig } from "@/components/shared/deep-dive/journey/types";

export const journeyThroughAotearoa: JourneyConfig = {
  "slug": "journey-through-aotearoa",
  "regionName": "Living Cultures",
  "regionHref": "/oceania/deep-dives/living-cultures",
  "title": "Journey through",
  "titleAccent": "Aotearoa",
  "eyebrow": "Māori voyaging, warrior traditions and living culture",
  "intro": "Kia ora! Travel from the Pacific ocean into Aotearoa. Discover the navigators, pā settlements, warrior traditions, haka, taonga and the living cultures of Māori communities. This is an illustrated journey of discovery, not a real route or cultural ceremony.",
  "startLabel": "Across the Pacific",
  "endLabel": "Keep discovering Aotearoa",
  "visualStyle": "aotearoa",
  "theme": {
    "background": "#e5ecdd",
    "surface": "#f7f6ed",
    "text": "#18392f",
    "mutedText": "#425e51",
    "primary": "#245e4d",
    "secondary": "#9b3b30",
    "accent": "#b6d6a0",
    "dark": "#15352f",
    "path": "#66896c",
    "pathLight": "#c4d6a0",
    "pathDark": "#315d4a"
  },
  "stops": [
    {
      "id": "voyaging",
      "type": "landmark",
      "title": "Across the Pacific",
      "eyebrow": "Discover",
      "largeLabel": "1250–1300 CE",
      "text": "The ancestors of Māori came to Aotearoa from eastern Polynesia in ocean-going waka. Archaeological evidence places the first settlement roughly between 1250 and 1300 CE. Navigators used the sky, winds and ocean to guide their voyages. Different iwi have their own accounts of these journeys.",
      "photo": {
        "src": "/images/history/oceania/living-history/voyaging-canoe.jpeg",
        "alt": "Pacific voyaging canoe",
        "caption": "A Pacific voyaging canoe, illustrating the region’s wider seafaring traditions."
      },
      "reading": {
        "label": "Te Ara: Māori arrival and settlement",
        "href": "https://teara.govt.nz/en/history/page-1"
      },
      "quiz": [
        {
          "prompt": "Which could help voyagers find their way across the Pacific?",
          "options": [
            "Stars, winds and ocean currents",
            "Road signs",
            "Modern satellites"
          ],
          "correct": 0,
          "explanation": "Pacific navigators used observations of the sky and sea, and knowledge passed between generations."
        }
      ]
    },
    {
      "id": "waka-taua",
      "type": "fact",
      "title": "Waka taua: canoes of strength",
      "text": "Māori built different waka for different purposes. Waka taua were large, often elaborately carved canoes used by war parties. Their making required craftsmanship, leadership and collective effort.",
      "reading": {
        "label": "Te Ara: waka taua",
        "href": "https://teara.govt.nz/en/waka-canoes"
      },
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-aotearoa/waka-taua.jpg",
        "alt": "Ngātokimatawhāorua at Waitangi, 2017",
        "caption": "Ngātokimatawhāorua at Waitangi, 2017 — Dirk Pons, CC0 1.0"
      },
      "mediaLinks": [
        {
          "label": "Photo source and credit",
          "href": "https://commons.wikimedia.org/wiki/File:Maori_Waka_at_Waitangi.jpg"
        },
        {
          "label": "Photo licence: CC0 1.0",
          "href": "https://creativecommons.org/publicdomain/zero/1.0/"
        }
      ]
    },
    {
      "id": "pa",
      "type": "reveal",
      "title": "Explore a pā",
      "text": "Pā were fortified places, but they were also part of everyday community life. At Ōtātara Pā in Hawke’s Bay, traces of terraces, living spaces and food storage remain. Discover what the features tell us.",
      "items": [
        {
          "id": "terraces",
          "title": "Tūāpapa — terraces",
          "reveal": "Level areas created on slopes could hold homes, gardens or storage."
        },
        {
          "id": "storage",
          "title": "Rua kūmara — food stores",
          "reveal": "Stored kūmara helped communities through the colder months."
        },
        {
          "id": "palisade",
          "title": "Palisades",
          "reveal": "Timber fences and earthworks helped protect communities."
        }
      ],
      "reading": {
        "label": "DOC: Ōtātara Pā Historic Reserve",
        "href": "https://www.doc.govt.nz/parks-and-recreation/places-to-go/hawkes-bay/places/napier-area/otatara-pa-historic-reserve/"
      },
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-aotearoa/otatara-pa.jpg",
        "alt": "Ōtātara Pā Historic Reserve",
        "caption": "Ōtātara Pā Historic Reserve — Jan from Napier, CC BY-SA 2.0"
      },
      "mediaLinks": [
        {
          "label": "Photo source and credit",
          "href": "https://commons.wikimedia.org/wiki/File:Otatara_P%C4%81_01.jpg"
        },
        {
          "label": "Photo licence: CC BY-SA 2.0",
          "href": "https://creativecommons.org/licenses/by-sa/2.0/"
        }
      ],
      "quiz": [
        {
          "prompt": "What does a pā tell us about Māori communities?",
          "options": [
            "They only travelled and never settled",
            "They built living places, stored food and protected their communities",
            "They had no farming"
          ],
          "correct": 1,
          "explanation": "Pā were important centres of community life as well as defence."
        }
      ]
    },
    {
      "id": "mau-rakau",
      "type": "fact",
      "title": "Mau rākau: warrior traditions",
      "text": "Māori communities developed martial arts and weapons traditions, including taiaha (a long wooden weapon). Warriors trained in agility, discipline and coordination. Mau rākau continues today as a cultural practice. Māori also grew crops, fished, traded, hunted and made art.",
      "highlight": "Warrior skills were one part of a much wider society, not the whole identity of Māori people.",
      "reading": {
        "label": "Te Ara: mau rākau",
        "href": "https://teara.govt.nz/en/mau-rakau-maori-use-of-weaponry"
      },
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-aotearoa/taiaha.jpg",
        "alt": "Taiaha from the Auckland Museum collection",
        "caption": "Taiaha from the Auckland Museum collection — Auckland Museum, AM 1914.26, CC BY 4.0"
      },
      "mediaLinks": [
        {
          "label": "Photo source and credit",
          "href": "https://commons.wikimedia.org/wiki/File:Taiaha_%28AM_1914.26-4%29.jpg"
        },
        {
          "label": "Photo licence: CC BY 4.0",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        }
      ]
    },
    {
      "id": "kapa-haka",
      "type": "fact",
      "title": "Kapa haka: more than a performance",
      "text": "Kapa haka brings together Māori group performance, movement, voices and stories. Haka are not all war dances; different performances suit different occasions. Kapa haka remains important in contemporary Māori life.",
      "photo": {
        "src": "/images/continents/oceania/countries/new-zealand/cultural-spotlight/maori-kapa-haka.jpg",
        "alt": "Māori kapa haka performance"
      },
      "reading": {
        "label": "Te Ara: kapa haka",
        "href": "https://teara.govt.nz/en/kapa-haka"
      },
      "mediaLinks": [
        {
          "label": "Watch: Ka Mate explained (All Blacks, 1:17)",
          "href": "https://www.allblacks.com/watch/964100"
        },
        {
          "label": "Watch: Waihīrere kapa haka performance",
          "href": "https://teara.govt.nz/en/video/2293/kapa-haka"
        },
        {
          "label": "Watch: haka honouring Ranginui Walker",
          "href": "https://teara.govt.nz/en/video/47895/takaputahi-tena-huakina"
        }
      ]
    },
    {
      "id": "ka-mate",
      "type": "fact",
      "title": "The story behind Ka Mate",
      "text": "Ka Mate was composed by Te Rauparaha, a leader of Ngāti Toa Rangatira, in the early 1800s. In the oral histories of Ngāti Toa and Ngāti Tūwharetoa, it tells of his survival during a time of conflict. The haka is a taonga of Ngāti Toa Rangatira, not simply a rugby chant.",
      "reading": {
        "label": "Ngāti Toa Rangatira: the story of Ka Mate",
        "href": "https://www.toarangatira.iwi.nz/kamate"
      },
      "mediaLinks": [
        {
          "label": "Hear a chant by Te Rauparaha (Ngāti Toa)",
          "href": "https://teara.govt.nz/en/music/3918/chant-composed-by-te-rauparaha"
        }
      ]
    },
    {
      "id": "reo",
      "type": "reveal",
      "title": "Kia ora! Discover te reo Māori",
      "text": "Te reo Māori is a living language. Open these everyday greetings and notice how each can be used.",
      "items": [
        {
          "id": "kia-ora",
          "title": "Kia ora",
          "reveal": "A friendly hello or greeting."
        },
        {
          "id": "tena-koe",
          "title": "Tēnā koe",
          "reveal": "A greeting to one person."
        },
        {
          "id": "tena-koutou",
          "title": "Tēnā koutou",
          "reveal": "A greeting to three or more people."
        }
      ],
      "reading": {
        "label": "Māori Language.net: greetings",
        "href": "https://www.maorilanguage.net/maori-words-phrases/greetings-mihi/"
      }
    },
    {
      "id": "marae",
      "type": "reveal",
      "title": "A place to belong",
      "text": "A marae is a community gathering place. It connects people with their ancestors and each other. Visitors follow the guidance of their hosts; protocols differ among communities.",
      "photo": {
        "src": "/images/continents/oceania/countries/new-zealand/fact-file/maori-marae-meeting-house.jpg",
        "alt": "A Māori wharenui meeting house"
      },
      "items": [
        {
          "id": "wharenui",
          "title": "Wharenui",
          "reveal": "The meeting house is a place for gatherings, learning and celebrations."
        },
        {
          "id": "wharekai",
          "title": "Wharekai",
          "reveal": "The dining space is where people share kai (food)."
        },
        {
          "id": "whanau",
          "title": "Whānau",
          "reveal": "Family and extended family ties help connect people to their community."
        }
      ],
      "reading": {
        "label": "Te Ara: marae buildings and community",
        "href": "https://teara.govt.nz/en/marae-management-te-whakahaere-marae/page-1"
      },
      "mediaLinks": [
        {
          "label": "Discover whakapapa and ancestry",
          "href": "https://teara.govt.nz/en/whakapapa-genealogy"
        }
      ]
    },
    {
      "id": "whakairo",
      "type": "fact",
      "title": "Whakairo: stories carved in wood",
      "text": "Māori developed distinctive carving traditions from Polynesian roots. Carved meeting houses and waka can express ancestry, relationships and identity. Meanings vary; learn from the artists and communities rather than copying designs.",
      "reading": {
        "label": "Te Ara: Māori carving",
        "href": "https://teara.govt.nz/en/whakairo-maori-carving"
      }
    },
    {
      "id": "weaving",
      "type": "reveal",
      "title": "Harakeke and the art of weaving",
      "text": "Harakeke (New Zealand flax) is used in raranga, the art of weaving. Knowledge of the plants, fibres and techniques is passed between generations.",
      "photo": {
        "src": "/images/continents/oceania/countries/new-zealand/cultural-spotlight/maori-harakeke-weaving.jpg",
        "alt": "Māori harakeke weaving"
      },
      "items": [
        {
          "id": "kete",
          "title": "Kete",
          "reveal": "A woven bag or basket used to carry things."
        },
        {
          "id": "whariki",
          "title": "Whāriki",
          "reveal": "A woven mat."
        },
        {
          "id": "poi",
          "title": "Poi",
          "reveal": "Harakeke fibre has also been used in traditional poi."
        }
      ],
      "reading": {
        "label": "Te Papa: the wonder of harakeke",
        "href": "https://www.tepapa.govt.nz/learn/for-educators/teaching-resources/ko-au-te-taiao/ko-au-te-taiao-explore/how-is-te-taiao-reflected-in-toi-maori/activity-b-the-wonder-of-harakeke"
      },
      "mediaLinks": [
        {
          "label": "Watch a contemporary poi performance",
          "href": "https://teara.govt.nz/en/video/47772/contemporary-poi-performance"
        }
      ]
    },
    {
      "id": "pounamu",
      "type": "fact",
      "title": "Pounamu: a treasured stone",
      "text": "Pounamu is a treasured greenstone. For Ngāi Tahu, it holds deep connections to ancestry and identity. It is used to create valued objects, and the stone is carefully managed by its customary owners.",
      "photo": {
        "src": "/images/continents/oceania/countries/new-zealand/cultural-spotlight/maori-pounamu-carving.jpg",
        "alt": "Māori pounamu carving"
      },
      "highlight": "Taonga means a treasure or something highly valued.",
      "reading": {
        "label": "Ngāi Tahu: pounamu",
        "href": "https://ngaitahu.iwi.nz/te-runanga-o-ngai-tahu/our-work-pou/strategy-and-environment/pounamu/"
      }
    },
    {
      "id": "moko",
      "type": "fact",
      "title": "Tā moko and identity",
      "text": "Tā moko is a distinct Māori cultural art and practice. Moko can express identity and relationships, and its meanings depend on the person and their cultural context. It is not just decoration.",
      "highlight": "Learn from Māori artists; do not copy someone else’s moko or treat it as a costume.",
      "reading": {
        "label": "Te Papa: tāmoko, history and meanings",
        "href": "https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/maori/tamoko-maori-tattoos-history-practice-and-meanings"
      }
    },
    {
      "id": "listen-tui",
      "type": "ambient",
      "title": "Pause and listen to the bush",
      "eyebrow": "Sounds of Aotearoa",
      "text": "Listen to tūī recorded in Wellington, September 2026. Recording: Heidi Meudt, CC BY-SA 4.0.",
      "audioSrc": "/audio/oceania/deep-dives/journey-through-aotearoa/tui.ogg",
      "buttonLabel": "Listen to tūī",
      "prompt": "Listen for the changing pitch and rhythm of the birds."
    },
    {
      "id": "taonga-puoro",
      "type": "reveal",
      "title": "Taonga puoro — instruments with a voice",
      "text": "Traditional Māori instruments have many roles, including signalling, ceremonies and making music. Musicians and knowledge holders have helped bring these sounds to new generations.",
      "items": [
        {
          "id": "putatara",
          "title": "Pūtātara",
          "reveal": "A shell trumpet with a carrying sound, used for signalling and on ceremonial occasions."
        },
        {
          "id": "koauau",
          "title": "Kōauau",
          "reveal": "A small flute. Its music has many uses and meanings."
        },
        {
          "id": "purerehua",
          "title": "Pūrerehua",
          "reveal": "A spinning instrument that makes a humming sound."
        }
      ],
      "reading": {
        "label": "Te Papa: Māori musical instruments",
        "href": "https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/maori/maori-musical-instruments"
      },
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-aotearoa/putatara.jpg",
        "alt": "Pūtātara at a Matariki celebration, Auckland",
        "caption": "Pūtātara at a Matariki celebration, Auckland — Ле Лой, CC0 1.0"
      },
      "mediaLinks": [
        {
          "label": "Photo source and credit",
          "href": "https://commons.wikimedia.org/wiki/File:P%C5%ABt%C4%81tara.jpg"
        },
        {
          "label": "Photo licence: CC0 1.0",
          "href": "https://creativecommons.org/publicdomain/zero/1.0/"
        },
        {
          "label": "Listen: pūtātara shell trumpet",
          "href": "https://teara.govt.nz/en/music/42153/playing-the-putatara"
        },
        {
          "label": "Listen: kōauau flute",
          "href": "https://teara.govt.nz/en/music/42164/koauau-ponga-ihu"
        },
        {
          "label": "Listen: New Zealand birds (DOC)",
          "href": "https://www.doc.govt.nz/nature/native-animals/birds/bird-songs-and-calls"
        },
        {
          "label": "Tūī recording credit: Heidi Meudt",
          "href": "https://commons.wikimedia.org/wiki/File:Tui_singing_in_Newtown_Wellington_September_2026.ogg"
        },
        {
          "label": "Tūī recording licence: CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        }
      ]
    },
    {
      "id": "matariki",
      "type": "reveal",
      "title": "Matariki: looking to the stars",
      "text": "The rising of the Matariki star cluster in midwinter marks the Māori New Year for many communities. Some iwi use Puanga or other signs. Explore three ideas associated with the occasion.",
      "items": [
        {
          "id": "past",
          "title": "Remember",
          "reveal": "Think about loved ones and people who have passed away."
        },
        {
          "id": "present",
          "title": "Celebrate",
          "reveal": "Spend time with whānau and appreciate what you have."
        },
        {
          "id": "future",
          "title": "Look ahead",
          "reveal": "Make plans and hopes for the coming year."
        }
      ],
      "reading": {
        "label": "Matariki: learn about the celebration",
        "href": "https://www.matariki.com/about"
      }
    },
    {
      "id": "waitangi",
      "type": "fact",
      "title": "Te Tiriti o Waitangi",
      "text": "In 1840, many Māori rangatira (leaders) signed Te Tiriti o Waitangi with representatives of the British Crown. The Māori and English texts differ in important ways. Questions about rights, land and the agreement remain important. Māori people continue to lead, create and shape Aotearoa today.",
      "photo": {
        "src": "/images/continents/oceania/countries/new-zealand/fact-file/waitangi-treaty-grounds.jpg",
        "alt": "Waitangi Treaty Grounds"
      },
      "reading": {
        "label": "Waitangi Treaty Grounds: history",
        "href": "https://www.waitangi.org.nz/about/history"
      }
    },
    {
      "id": "reflect",
      "type": "choice",
      "title": "What will you take away?",
      "text": "Māori cultures are living cultures, with different iwi, traditions and ways of life. Which discoveries would you like to investigate further?",
      "instruction": "Choose two things to explore in your SMSC book.",
      "options": [
        "Ocean voyaging",
        "Pā and warrior traditions",
        "Haka and its meanings",
        "Carving, weaving and identity",
        "Taonga puoro and Matariki",
        "Te Tiriti o Waitangi"
      ],
      "maxChoices": 2,
      "completionText": "Find a reliable Māori-led or museum source and add your discoveries to your SMSC book. Record where you found your information."
    }
  ],
  "decorations": [
    {
      "id": "sea",
      "content": "🌊",
      "top": 2,
      "left": 49,
      "size": "medium",
      "opacity": 0.75,
      "hideOnMobile": true
    },
    {
      "id": "fern-north",
      "content": "🌿",
      "top": 30,
      "left": 51,
      "size": "large",
      "opacity": 0.35,
      "rotation": -28,
      "hideOnMobile": true
    },
    {
      "id": "fern-south",
      "content": "🌿",
      "top": 66,
      "left": 49,
      "size": "large",
      "opacity": 0.35,
      "rotation": 25,
      "hideOnMobile": true
    },
    {
      "id": "mountain",
      "content": "🏔️",
      "top": 88,
      "left": 51,
      "size": "medium",
      "opacity": 0.55,
      "hideOnMobile": true
    }
  ]
};
