import type { JourneyConfig } from "@/components/shared/deep-dive/journey/types";

export const journeyThroughCountry: JourneyConfig = {
  "slug": "journey-through-country",
  "regionName": "Oceania",
  "regionHref": "/oceania",
  "title": "Journey through",
  "titleAccent": "Country",
  "eyebrow": "Aboriginal Australian knowledge and living cultures",
  "intro": "Follow an illustrated trail through selected examples of Aboriginal Australian knowledge. This is a learning journey, not a real route or a cultural ceremony. We acknowledge the Traditional Custodians of the lands and waters explored here.",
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
        "label": "Explore AIATSIS",
        "href": "https://aiatsis.gov.au/"
      }
    },
    {
      "id": "many-peoples",
      "type": "fact",
      "title": "Many peoples, many languages",
      "text": "Australia is home to many distinct Aboriginal nations and Torres Strait Islander peoples. This journey explores selected Aboriginal examples, not a single way of life.",
      "marker": "🗺️",
      "eyebrow": "Discovery 02",
      "highlight": "Country is not one uniform culture.",
      "reading": {
        "label": "Explore the AIATSIS map",
        "href": "https://aiatsis.gov.au/explore/map-indigenous-australia"
      }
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
      }
    },
    {
      "id": "water",
      "type": "fact",
      "title": "Water is precious",
      "text": "In dry regions, knowledge of water sources and seasonal changes has long been important. Water places can also have cultural significance. Never assume a water source is safe to drink from.",
      "marker": "💧",
      "eyebrow": "Discovery 04",
      "highlight": "Water connects people, animals and landscapes."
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
      ]
    },
    {
      "id": "shelter",
      "type": "fact",
      "title": "Shelter and home",
      "text": "Shelters have varied with climate, available materials and community practices. Some were made from branches, bark or grasses; rock shelters were also used in some places. Aboriginal people today live in many kinds of homes.",
      "marker": "🏡",
      "eyebrow": "Discovery 08"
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
      }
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
        "src": "/images/continents/oceania/countries/australia/fact-file/aboriginal-rock-art.jpg",
        "alt": "Aboriginal Australian rock art",
        "caption": "Existing rock art reference photograph; site and permissions require review."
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
      "id": "reflect",
      "type": "choice",
      "title": "What will you remember?",
      "text": "Choose two things you want to learn more about.",
      "marker": "💭",
      "eyebrow": "Discovery 14",
      "instruction": "Choose two discoveries",
      "options": [
        "Languages and Country",
        "Bush foods",
        "Tracking",
        "Art and stories",
        "Caring for Country",
        "Aboriginal life today"
      ],
      "maxChoices": 2,
      "completionText": "Take your discoveries back to your SMSC book. Find out whose Country a particular example comes from."
    }
  ]
};
