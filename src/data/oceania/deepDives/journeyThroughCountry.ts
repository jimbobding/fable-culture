import type { JourneyConfig } from "@/components/shared/deep-dive/journey/types";

export const journeyThroughCountry: JourneyConfig = {
  "slug": "journey-through-country",
  "regionName": "Living Cultures",
  "regionHref": "/oceania/deep-dives/living-cultures",
  "title": "Journey through",
  "titleAccent": "Country",
  "eyebrow": "Aboriginal Australian knowledge and living cultures",
  "intro": "Australia’s Aboriginal peoples are recognised for the world’s oldest continuing cultures. Archaeological finds in northern Australia date to around 65,000 years ago. These diverse cultures are living, evolving and passed on between generations. Follow an illustrated trail through selected examples of Aboriginal Australian knowledge. This is a learning journey, not a real route or a cultural ceremony. We acknowledge the Traditional Custodians of the lands and waters explored here.",
  "startLabel": "Every landscape has a story",
  "endLabel": "Keep learning about Country",
  "visualStyle": "outback",
  "theme": {
    "background": "#ead6af",
    "surface": "#fff3dc",
    "text": "#39271e",
    "mutedText": "#624a37",
    "primary": "#86452e",
    "secondary": "#66734b",
    "accent": "#e9b66d",
    "dark": "#44291e",
    "path": "#b87548",
    "pathLight": "#d49b68",
    "pathDark": "#75442c"
  },
  "decorations": [
    {
      "id": "d0",
      "content": "🪨",
      "top": 4,
      "left": 82,
      "size": "large",
      "rotation": -12,
      "hideOnMobile": true
    },
    {
      "id": "d1",
      "content": "🌿",
      "top": 11,
      "left": 15,
      "size": "large",
      "rotation": 8,
      "hideOnMobile": true
    },
    {
      "id": "d2",
      "content": "🦘",
      "top": 19,
      "left": 82,
      "size": "large",
      "rotation": -8,
      "hideOnMobile": true
    },
    {
      "id": "d3",
      "content": "🐾",
      "top": 26,
      "left": 18,
      "size": "large",
      "rotation": 15,
      "hideOnMobile": true
    },
    {
      "id": "d4",
      "content": "🌳",
      "top": 34,
      "left": 80,
      "size": "large",
      "rotation": 5,
      "hideOnMobile": true
    },
    {
      "id": "d5",
      "content": "🪨",
      "top": 42,
      "left": 16,
      "size": "large",
      "rotation": -10,
      "hideOnMobile": true
    },
    {
      "id": "d6",
      "content": "🌾",
      "top": 50,
      "left": 82,
      "size": "large",
      "rotation": 10,
      "hideOnMobile": true
    },
    {
      "id": "d7",
      "content": "🌿",
      "top": 58,
      "left": 17,
      "size": "large",
      "rotation": -8,
      "hideOnMobile": true
    },
    {
      "id": "d8",
      "content": "🌳",
      "top": 66,
      "left": 82,
      "size": "large",
      "rotation": 8,
      "hideOnMobile": true
    },
    {
      "id": "d9",
      "content": "🪨",
      "top": 74,
      "left": 15,
      "size": "large",
      "rotation": 12,
      "hideOnMobile": true
    },
    {
      "id": "d10",
      "content": "🌿",
      "top": 82,
      "left": 82,
      "size": "large",
      "rotation": -12,
      "hideOnMobile": true
    },
    {
      "id": "d11",
      "content": "🐾",
      "top": 91,
      "left": 18,
      "size": "large",
      "rotation": 10,
      "hideOnMobile": true
    }
  ],
  "stops": [
    {
      "id": "country",
      "type": "landmark",
      "title": "What is Country?",
      "text": "For many Aboriginal peoples, Country means more than land. It includes waters, living things, ancestors, relationships and responsibilities. Each community has its own knowledge and connections.",
      "marker": "🌏",
      "eyebrow": "Discovery 01",
      "largeLabel": "COUNTRY",
      "photo": {
        "src": "/images/continents/oceania/countries/australia/uluru-red-centre-landscape.jpg",
        "alt": "Uluṟu landscape",
        "caption": "Uluṟu is on Aṉangu Country."
      },
      "reading": {
        "label": "National Museum: evidence of first peoples",
        "href": "https://digital-classroom.nma.gov.au/defining-moments/evidence-first-peoples"
      }
    },
    {
      "id": "listen-dawn",
      "type": "ambient",
      "title": "Listen to Kakadu at dawn",
      "text": "A field recording from Kakadu National Park.",
      "audioSrc": "/audio/oceania/deep-dives/journey-through-country/kakadu-dawn.mp3",
      "marker": "🎧",
      "buttonLabel": "Listen",
      "prompt": "What can you hear?"
    },
    {
      "id": "many-peoples",
      "type": "fact",
      "title": "Many peoples, many languages",
      "text": "Australia is home to many distinct Aboriginal nations and Torres Strait Islander peoples. This journey explores selected Aboriginal examples, not a single way of life. The world’s oldest continuing cultures are found in Australia, with archaeological evidence going back around 65,000 years.",
      "marker": "🗺️",
      "eyebrow": "Discovery 02",
      "highlight": "Around 65,000 years of cultural history — and still continuing.",
      "reading": {
        "label": "Explore the AIATSIS map",
        "href": "https://aiatsis.gov.au/explore/map-indigenous-australia"
      }
    },
    {
      "id": "journeys",
      "type": "fact",
      "title": "Journeys across Country",
      "marker": "👣",
      "text": "The English term walkabout has historically been used for journeys by Aboriginal people, including travel connected with learning, family, seasonal movement and cultural responsibilities. It can also be a misleading stereotype. Journeys and their meanings differ between communities; some knowledge is not public. These are purposeful journeys, not simply wandering.",
      "eyebrow": "Explore Country"
    },
    {
      "id": "landscape",
      "type": "reveal",
      "title": "Read the landscape",
      "text": "Knowledge of plants, animals, weather and landforms is built through observation and passed between generations.",
      "marker": "🪨",
      "eyebrow": "Discovery 03",
      "items": [
        {
          "id": "0",
          "title": "Plants",
          "reveal": "Changes in flowering and fruiting can signal seasonal changes.",
          "icon": "🌿"
        },
        {
          "id": "1",
          "title": "Tracks",
          "reveal": "Footprints can reveal which animals have passed.",
          "icon": "🐾"
        },
        {
          "id": "2",
          "title": "Weather",
          "reveal": "Wind, clouds and rainfall can help people understand changing conditions.",
          "icon": "☁️"
        }
      ],
      "photo": {
        "src": "/images/continents/oceania/countries/australia/places/purnululu-bungle-bungles.jpg",
        "alt": "Purnululu sandstone formations",
        "caption": "Purnululu, in the Kimberley region."
      },
      "quiz": [
        {
          "prompt": "What might animal tracks tell us?",
          "options": [
            "Which animals passed through",
            "The exact age of a tree",
            "Tomorrow’s temperature"
          ],
          "correct": 0,
          "explanation": "Tracks can provide clues about animals and their movements."
        }
      ]
    },
    {
      "id": "listen-woodland",
      "type": "ambient",
      "title": "Listen to Victorian woodland",
      "text": "Compare the sounds of a different Australian landscape.",
      "audioSrc": "/audio/oceania/deep-dives/journey-through-country/woodland-birds.ogg",
      "marker": "🎧",
      "buttonLabel": "Listen",
      "prompt": "What can you hear?"
    },
    {
      "id": "water",
      "type": "fact",
      "title": "Water is precious",
      "text": "In dry regions, knowledge of water sources and seasonal changes has long been important. Water places can also have cultural significance. Never assume a water source is safe to drink from.",
      "marker": "💧",
      "eyebrow": "Discovery 04",
      "highlight": "Water connects people, animals and landscapes.",
      "quiz": [
        {
          "prompt": "Which clue might suggest water is nearby?",
          "options": [
            "Dry stones alone",
            "Changes in vegetation and animal activity",
            "The colour of the sky alone"
          ],
          "correct": 1,
          "explanation": "Local vegetation and animal activity can offer clues, but they do not guarantee safe water."
        }
      ]
    },
    {
      "id": "foods",
      "type": "reveal",
      "title": "Discover bush foods",
      "text": "Different regions have different foods and ways of preparing them. Knowledge belongs to the communities who hold it. Never eat unfamiliar wild plants.",
      "marker": "🌱",
      "eyebrow": "Discovery 05",
      "items": [
        {
          "id": "0",
          "title": "Seeds",
          "reveal": "Some communities grind suitable seeds to make food.",
          "icon": "🌾"
        },
        {
          "id": "1",
          "title": "Fruit",
          "reveal": "Native fruits are gathered when in season.",
          "icon": "🍃"
        },
        {
          "id": "2",
          "title": "Roots",
          "reveal": "Some edible roots require specialist preparation.",
          "icon": "🌱"
        }
      ],
      "photo": {
        "src": "/images/continents/oceania/countries/australia/fact-file/australian-bush-foods.jpg",
        "alt": "Australian bush foods",
        "caption": "Examples of bush foods; species and preparation vary."
      }
    },
    {
      "id": "tracking",
      "type": "reveal",
      "title": "Follow the clues",
      "text": "Experienced trackers can interpret footprints, disturbed soil and other signs. These skills can support wildlife research and conservation today.",
      "marker": "🐾",
      "eyebrow": "Discovery 06",
      "items": [
        {
          "id": "0",
          "title": "Footprints",
          "reveal": "Shape and spacing can help identify an animal.",
          "icon": "🐾"
        },
        {
          "id": "1",
          "title": "Disturbed ground",
          "reveal": "Marks may show where an animal has searched for food.",
          "icon": "🪨"
        },
        {
          "id": "2",
          "title": "Observation",
          "reveal": "Careful observation helps build a picture of animal behaviour.",
          "icon": "👀"
        }
      ]
    },
    {
      "id": "listen-kookaburra",
      "type": "sound",
      "title": "Who is calling?",
      "audioSrc": "/audio/oceania/deep-dives/journey-through-country/kookaburra.ogg",
      "question": "Which bird makes this call?",
      "answers": [
        {
          "id": "k",
          "label": "Laughing kookaburra",
          "correct": true
        },
        {
          "id": "e",
          "label": "Emu"
        },
        {
          "id": "p",
          "label": "Penguin"
        }
      ],
      "revealTitle": "Laughing kookaburra",
      "revealText": "The laughing kookaburra has a distinctive call.",
      "marker": "🎧"
    },
    {
      "id": "tools",
      "type": "reveal",
      "title": "Tools and ingenuity",
      "text": "Aboriginal technologies vary across Country. Materials and designs are adapted to local needs.",
      "marker": "🛠️",
      "eyebrow": "Discovery 07",
      "items": [
        {
          "id": "0",
          "title": "Grinding stones",
          "reveal": "Used in some communities to process seeds and other materials.",
          "icon": "🪨"
        },
        {
          "id": "1",
          "title": "Digging sticks",
          "reveal": "Useful for gathering certain foods and working soil.",
          "icon": "🌿"
        },
        {
          "id": "2",
          "title": "Baskets",
          "reveal": "Different weaving traditions use locally available fibres.",
          "icon": "🧺"
        }
      ],
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-country/woven-basket.jpg",
        "alt": "Woven basket from Queensland",
        "caption": "Woven basket from Queensland — reference image, permissions review pending."
      }
    },
    {
      "id": "unaipon",
      "type": "fact",
      "title": "David Unaipon (1872–1967)",
      "text": "A Ngarrindjeri inventor, writer and thinker whose portrait appears on the Australian $50 note.",
      "marker": "📖",
      "eyebrow": "Meet the people"
    },
    {
      "id": "coolamon",
      "type": "fact",
      "title": "Carrying vessels",
      "text": "Coolamons are wooden vessels used for carrying various items; forms and uses differ between communities.",
      "marker": "🪨",
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-country/coolamon.jpg",
        "alt": "Carrying vessels",
        "caption": "Carrying vessels — reference image, permissions review pending."
      },
      "quiz": [
        {
          "prompt": "What could a coolamon be used for?",
          "options": [
            "Telling the time",
            "Making a map",
            "Carrying food or other items"
          ],
          "correct": 2,
          "explanation": "Coolamons are carrying vessels; their uses vary."
        }
      ]
    },
    {
      "id": "shelter",
      "type": "fact",
      "title": "Shelter and home",
      "text": "Shelters have varied with climate, available materials and community practices. Some were made from branches, bark or grasses; rock shelters were also used in some places. Aboriginal people today live in many kinds of homes.",
      "marker": "🏡",
      "eyebrow": "Discovery 08",
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-country/bark-shelter.jpg",
        "alt": "Historical photograph of a bark shelter",
        "caption": "Historical photograph of a bark shelter — reference image, permissions review pending."
      }
    },
    {
      "id": "seasons",
      "type": "fact",
      "title": "More than four seasons",
      "text": "Many Aboriginal seasonal calendars recognise local changes in plants, animals and weather. Calendars differ between Countries.",
      "marker": "☀️",
      "eyebrow": "Discovery 09",
      "highlight": "Seasons are understood through local knowledge.",
      "reading": {
        "label": "Explore Indigenous weather knowledge",
        "href": "https://www.bom.gov.au/iwk/"
      },
      "quiz": [
        {
          "prompt": "Are seasonal calendars identical across Australia?",
          "options": [
            "Yes",
            "No, they reflect local conditions"
          ],
          "correct": 1,
          "explanation": "Different Countries have different seasonal patterns."
        }
      ]
    },
    {
      "id": "listen-backyard",
      "type": "ambient",
      "title": "Listen to an Australian backyard",
      "text": "Nature sounds can be heard in everyday places too.",
      "audioSrc": "/audio/oceania/deep-dives/journey-through-country/bush-ambience.mp3",
      "marker": "🎧",
      "buttonLabel": "Listen",
      "prompt": "What can you hear?"
    },
    {
      "id": "care",
      "type": "reveal",
      "title": "Caring for Country",
      "text": "Aboriginal land managers and rangers combine cultural knowledge with contemporary tools. In some places, carefully planned cultural burning supports Country. It requires specialist knowledge and permission.",
      "marker": "🌿",
      "eyebrow": "Discovery 10",
      "items": [
        {
          "id": "0",
          "title": "Protect habitats",
          "reveal": "Rangers monitor wildlife and protect important places.",
          "icon": "🦘"
        },
        {
          "id": "1",
          "title": "Manage weeds",
          "reveal": "Removing invasive plants can support native ecosystems.",
          "icon": "🌱"
        },
        {
          "id": "2",
          "title": "Cultural burning",
          "reveal": "Practices vary by Country and are led by people with appropriate knowledge.",
          "icon": "🔥"
        }
      ],
      "quiz": [
        {
          "prompt": "Why might specialist-led cultural burning be used?",
          "options": [
            "To support healthy habitats",
            "To burn every tree",
            "To remove all wildlife"
          ],
          "correct": 0,
          "explanation": "Carefully managed burning can support Country in some places."
        }
      ]
    },
    {
      "id": "rock-art",
      "type": "landmark",
      "title": "Rock art",
      "text": "Rock art can hold histories, relationships and cultural knowledge. Some places and images are restricted. Only visit permitted sites and follow community guidance.",
      "marker": "🪨",
      "eyebrow": "Discovery 11",
      "largeLabel": "ART & COUNTRY",
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-country/kakadu-rock-art.jpg",
        "alt": "Rock painting at Kakadu",
        "caption": "Rock painting at Kakadu — reference image, permissions review pending."
      },
      "quiz": [
        {
          "prompt": "How should we treat rock art?",
          "options": [
            "Touch it to feel the paint",
            "Copy every design",
            "Follow local guidance and protect it"
          ],
          "correct": 2,
          "explanation": "Rock art holds cultural knowledge; access and sharing may be restricted."
        }
      ]
    },
    {
      "id": "engravings",
      "type": "fact",
      "title": "Rock engravings",
      "text": "Engraving is another form of rock art. Respect local guidance about viewing and sharing images.",
      "marker": "🪨",
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-country/rock-engravings.jpg",
        "alt": "Rock engravings",
        "caption": "Rock engravings — reference image, permissions review pending."
      }
    },
    {
      "id": "stories",
      "type": "fact",
      "title": "Passing on knowledge",
      "text": "Knowledge can be shared through language, stories, art, song and learning with family and community. Not all stories or designs are available for public use.",
      "marker": "📖",
      "eyebrow": "Discovery 12",
      "highlight": "Respect the knowledge holders.",
      "photo": {
        "src": "/images/continents/oceania/countries/australia/cultural-spotlight/western-desert-art.jpg",
        "alt": "Western Desert artwork",
        "caption": "Artwork reference; artist and permissions require review."
      }
    },
    {
      "id": "bark-art",
      "type": "fact",
      "title": "Painting on bark",
      "text": "Bark painting is one of many distinct Aboriginal artistic traditions.",
      "marker": "🪨",
      "photo": {
        "src": "/images/continents/oceania/deep-dives/journey-through-country/bark-painting.jpg",
        "alt": "Painting on bark",
        "caption": "Painting on bark — reference image, permissions review pending."
      }
    },
    {
      "id": "namatjira",
      "type": "fact",
      "title": "Albert Namatjira (1902–1959)",
      "text": "A Western Arrarnta artist celebrated for watercolour landscapes of Central Australia.",
      "marker": "📖",
      "eyebrow": "Meet the people"
    },
    {
      "id": "kngwarray",
      "type": "fact",
      "title": "Emily Kam Kngwarray (c. 1910–1996)",
      "text": "An Anmatyerr artist whose paintings express connections to her Country, Alhalkerre.",
      "marker": "📖",
      "eyebrow": "Meet the people"
    },
    {
      "id": "today",
      "type": "fact",
      "title": "Living cultures today",
      "text": "Aboriginal cultures are living and changing. Oodgeroo Noonuccal was a poet, educator and campaigner from the Noonuccal people of Minjerribah. Aboriginal people continue to shape Australian life in many fields.",
      "marker": "📚",
      "eyebrow": "Discovery 13",
      "photo": {
        "src": "/images/continents/oceania/countries/australia/figures/oodgeroo-noonuccal.jpg",
        "alt": "Oodgeroo Noonuccal",
        "caption": "Poet, educator and campaigner."
      }
    },
    {
      "id": "freeman",
      "type": "fact",
      "title": "Cathy Freeman (born 1973)",
      "text": "An Aboriginal Australian athlete who won Olympic gold in the 400 metres at Sydney 2000.",
      "marker": "📖",
      "eyebrow": "Meet the people",
      "photo": {
        "src": "/images/continents/oceania/countries/australia/figures/cathy-freeman.jpg",
        "alt": "Cathy Freeman (born 1973)",
        "caption": "Reference photograph — permissions review pending."
      }
    },
    {
      "id": "journey-challenge",
      "type": "fact",
      "title": "Journey Challenge",
      "marker": "🏆",
      "eyebrow": "Final challenge",
      "text": "Put your discoveries to the test. You can try again if you need to.",
      "quiz": [
        {
          "prompt": "What does Country include?",
          "options": [
            "Only soil",
            "Land, waters, relationships and responsibilities",
            "Only buildings"
          ],
          "correct": 1,
          "explanation": "Country is more than land."
        },
        {
          "prompt": "What could a coolamon be used for?",
          "options": [
            "Telling the time",
            "Making a map",
            "Carrying food or other items"
          ],
          "correct": 2,
          "explanation": "Coolamons are carrying vessels; their uses vary."
        },
        {
          "prompt": "Are seasonal calendars identical across Australia?",
          "options": [
            "Yes",
            "No, they reflect local conditions"
          ],
          "correct": 1,
          "explanation": "Different Countries have different seasonal patterns."
        },
        {
          "prompt": "How should we treat rock art?",
          "options": [
            "Touch it to feel the paint",
            "Copy every design",
            "Follow local guidance and protect it"
          ],
          "correct": 2,
          "explanation": "Rock art holds cultural knowledge; access and sharing may be restricted."
        },
        {
          "prompt": "Who won Olympic gold in the 400 metres in Sydney?",
          "options": [
            "Cathy Freeman",
            "Albert Namatjira",
            "David Unaipon"
          ],
          "correct": 0,
          "explanation": "Cathy Freeman won gold in 2000."
        }
      ],
      "quizComplete": "Well done! You have completed the Journey Challenge. Keep exploring and learning about Country."
    }
  ]
};
